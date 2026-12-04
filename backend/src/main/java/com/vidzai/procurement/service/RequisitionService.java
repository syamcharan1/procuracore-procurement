package com.vidzai.procurement.service;

import com.vidzai.procurement.dto.RequisitionCreateDto;
import com.vidzai.procurement.dto.RequisitionItemDto;
import com.vidzai.procurement.entity.*;
import com.vidzai.procurement.enums.RequisitionStatus;
import com.vidzai.procurement.exception.ResourceNotFoundException;
import com.vidzai.procurement.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class RequisitionService {
    private final PurchaseRequisitionRepository requisitionRepository;
    private final DepartmentRepository departmentRepository;
    private final ProcurementCategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;
    private final ApprovalWorkflowEngine workflowEngine;
    private final AuditService auditService;

    public RequisitionService(PurchaseRequisitionRepository requisitionRepository,
                              DepartmentRepository departmentRepository,
                              ProcurementCategoryRepository categoryRepository,
                              SupplierRepository supplierRepository,
                              ApprovalWorkflowEngine workflowEngine,
                              AuditService auditService) {
        this.requisitionRepository = requisitionRepository;
        this.departmentRepository = departmentRepository;
        this.categoryRepository = categoryRepository;
        this.supplierRepository = supplierRepository;
        this.workflowEngine = workflowEngine;
        this.auditService = auditService;
    }

    public List<PurchaseRequisition> getAllRequisitions() {
        return requisitionRepository.findByOrderByCreatedAtDesc();
    }

    public List<PurchaseRequisition> getPendingApprovals() {
        return requisitionRepository.findPendingApprovals();
    }

    public PurchaseRequisition getById(Long id) {
        return requisitionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Requisition not found with id: " + id));
    }

    @Transactional
    public PurchaseRequisition createRequisition(RequisitionCreateDto dto, User requester) {
        PurchaseRequisition pr = new PurchaseRequisition();
        pr.setTitle(dto.getTitle());
        pr.setJustification(dto.getJustification());
        pr.setPriority(dto.getPriority());
        pr.setRequester(requester);
        pr.setRequiredDate(dto.getRequiredDate());

        Department dept = dto.getDepartmentId() != null
                ? departmentRepository.findById(dto.getDepartmentId()).orElse(requester.getDepartment())
                : requester.getDepartment();
        pr.setDepartment(dept);

        // Generate unique PR Number (e.g. PR-2026-1001)
        long count = requisitionRepository.count() + 1;
        String prNum = "PR-" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMM")) + "-" + String.format("%04d", count);
        pr.setPrNumber(prNum);

        BigDecimal total = BigDecimal.ZERO;

        for (RequisitionItemDto itemDto : dto.getItems()) {
            RequisitionItem item = new RequisitionItem();
            item.setItemDescription(itemDto.getItemDescription());
            item.setQuantity(itemDto.getQuantity());
            item.setEstimatedUnitPrice(itemDto.getEstimatedUnitPrice());
            
            BigDecimal lineTotal = itemDto.getEstimatedUnitPrice().multiply(BigDecimal.valueOf(itemDto.getQuantity()));
            item.setEstimatedTotal(lineTotal);
            total = total.add(lineTotal);

            if (itemDto.getCategoryId() != null) {
                categoryRepository.findById(itemDto.getCategoryId()).ifPresent(item::setCategory);
            }
            if (itemDto.getPreferredSupplierId() != null) {
                supplierRepository.findById(itemDto.getPreferredSupplierId()).ifPresent(item::setPreferredSupplier);
            }

            pr.addItem(item);
        }

        pr.setTotalAmount(total);

        // Enforce Requester Order Limit (10 Lakhs = ₹1,000,000)
        BigDecimal maxLimit = new BigDecimal("1000000");
        if (requester.getRole() == com.vidzai.procurement.enums.Role.ROLE_REQUESTER && total.compareTo(maxLimit) > 0) {
            throw new com.vidzai.procurement.exception.WorkflowException(
                "Order purchase limit exceeded: Requisition total (₹" + total + ") exceeds the maximum allowed requester threshold of ₹10,00,000 (10 Lakhs)."
            );
        }

        pr.setStatus(RequisitionStatus.PENDING_APPROVAL);

        // Build Multi-Level Approval Hierarchy Steps
        workflowEngine.generateApprovalSteps(pr);

        PurchaseRequisition saved = requisitionRepository.save(pr);

        auditService.log("PR_CREATED", "REQUISITION", saved.getId(), requester.getUsername(), requester.getRole().name(),
                "Created requisition " + saved.getPrNumber() + " with total $" + saved.getTotalAmount());

        return saved;
    }

    @Transactional
    public PurchaseRequisition markAsDelivered(Long id, User user) {
        PurchaseRequisition pr = getById(id);
        pr.setStatus(RequisitionStatus.DELIVERED);
        PurchaseRequisition saved = requisitionRepository.save(pr);
        auditService.log("PR_DELIVERED", "REQUISITION", saved.getId(), user.getUsername(), user.getRole().name(),
                "Requisition " + saved.getPrNumber() + " marked as DELIVERED by " + user.getFullName());
        return saved;
    }
}
