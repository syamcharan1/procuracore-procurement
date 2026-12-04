package com.vidzai.procurement.service;

import com.vidzai.procurement.dto.GoodsReceiptCreateDto;
import com.vidzai.procurement.entity.*;
import com.vidzai.procurement.enums.OrderStatus;
import com.vidzai.procurement.enums.RequisitionStatus;
import com.vidzai.procurement.exception.ResourceNotFoundException;
import com.vidzai.procurement.exception.WorkflowException;
import com.vidzai.procurement.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

@Service
public class PurchaseOrderService {
    private final PurchaseOrderRepository poRepository;
    private final GoodsReceiptRepository grnRepository;
    private final SupplierRepository supplierRepository;
    private final AuditService auditService;

    public PurchaseOrderService(PurchaseOrderRepository poRepository,
                                GoodsReceiptRepository grnRepository,
                                SupplierRepository supplierRepository,
                                AuditService auditService) {
        this.poRepository = poRepository;
        this.grnRepository = grnRepository;
        this.supplierRepository = supplierRepository;
        this.auditService = auditService;
    }

    public List<PurchaseOrder> getAllPurchaseOrders() {
        return poRepository.findByOrderByCreatedAtDesc();
    }

    public PurchaseOrder getById(Long id) {
        return poRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Purchase Order not found with id: " + id));
    }

    @Transactional
    public PurchaseOrder createPurchaseOrderFromRequisition(PurchaseRequisition pr, User issuer) {
        PurchaseOrder po = new PurchaseOrder();
        
        long count = poRepository.count() + 1;
        String poNum = "PO-" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMM")) + "-" + String.format("%04d", count);
        po.setPoNumber(poNum);
        po.setRequisition(pr);
        po.setTotalAmount(pr.getTotalAmount());
        po.setIssueDate(LocalDate.now());
        po.setExpectedDeliveryDate(LocalDate.now().plusDays(14));
        po.setStatus(OrderStatus.ISSUED);
        po.setIssuedBy(issuer);

        // Pick preferred supplier from first item or default active supplier
        Supplier supplier = null;
        for (RequisitionItem item : pr.getItems()) {
            if (item.getPreferredSupplier() != null) {
                supplier = item.getPreferredSupplier();
                break;
            }
        }
        if (supplier == null) {
            supplier = supplierRepository.findByActiveTrue().stream().findFirst()
                    .orElseThrow(() -> new WorkflowException("No active supplier available to assign PO."));
        }
        po.setSupplier(supplier);

        for (RequisitionItem prItem : pr.getItems()) {
            OrderItem poItem = new OrderItem();
            poItem.setItemDescription(prItem.getItemDescription());
            poItem.setCategory(prItem.getCategory());
            poItem.setOrderedQuantity(prItem.getQuantity());
            poItem.setReceivedQuantity(0);
            poItem.setUnitPrice(prItem.getEstimatedUnitPrice());
            poItem.setLineTotal(prItem.getEstimatedTotal());
            po.addItem(poItem);
        }

        pr.setStatus(RequisitionStatus.PO_GENERATED);

        PurchaseOrder savedPo = poRepository.save(po);

        auditService.log("PO_ISSUED", "PURCHASE_ORDER", savedPo.getId(), issuer.getUsername(), issuer.getRole().name(),
                "Issued PO " + savedPo.getPoNumber() + " to supplier " + supplier.getName() + " for $" + savedPo.getTotalAmount());

        return savedPo;
    }

    @Transactional
    public PurchaseOrder updateStatus(Long poId, OrderStatus newStatus, String performedBy) {
        PurchaseOrder po = getById(poId);
        po.setStatus(newStatus);
        PurchaseOrder saved = poRepository.save(po);

        auditService.log("PO_STATUS_UPDATED", "PURCHASE_ORDER", saved.getId(), performedBy, "PROCUREMENT_OFFICER",
                "Updated status of " + saved.getPoNumber() + " to " + newStatus);
        return saved;
    }

    @Transactional
    public GoodsReceipt recordGoodsReceipt(Long poId, GoodsReceiptCreateDto dto, User receivedByUser) {
        PurchaseOrder po = getById(poId);
        
        long grnCount = grnRepository.count() + 1;
        String grnNum = "GRN-" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMM")) + "-" + String.format("%04d", grnCount);

        GoodsReceipt grn = new GoodsReceipt();
        grn.setGrnNumber(grnNum);
        grn.setPurchaseOrder(po);
        grn.setReceivedBy(receivedByUser != null ? receivedByUser.getFullName() : "Store Manager");
        grn.setDeliveryNoteNumber(dto.getDeliveryNoteNumber());
        grn.setRemarks(dto.getRemarks());

        boolean allItemsReceived = true;
        Map<Long, Integer> qtyMap = dto.getReceivedQuantities();

        for (OrderItem item : po.getItems()) {
            if (qtyMap != null && qtyMap.containsKey(item.getId())) {
                int addQty = qtyMap.get(item.getId());
                item.setReceivedQuantity(item.getReceivedQuantity() + addQty);
            }
            if (item.getReceivedQuantity() < item.getOrderedQuantity()) {
                allItemsReceived = false;
            }
        }

        if (allItemsReceived) {
            po.setStatus(OrderStatus.FULFILLED);
        } else {
            po.setStatus(OrderStatus.PARTIALLY_FULFILLED);
        }

        po.getGoodsReceipts().add(grn);
        GoodsReceipt savedGrn = grnRepository.save(grn);
        poRepository.save(po);

        auditService.log("GOODS_RECEIVED", "PURCHASE_ORDER", po.getId(),
                receivedByUser != null ? receivedByUser.getUsername() : "Warehouse", "WAREHOUSE",
                "Recorded goods delivery note " + dto.getDeliveryNoteNumber() + " (GRN: " + grnNum + ")");

        return savedGrn;
    }
}
