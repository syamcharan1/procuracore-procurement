package com.vidzai.procurement.controller;

import com.vidzai.procurement.dto.GoodsReceiptCreateDto;
import com.vidzai.procurement.entity.GoodsReceipt;
import com.vidzai.procurement.entity.PurchaseOrder;
import com.vidzai.procurement.entity.User;
import com.vidzai.procurement.enums.OrderStatus;
import com.vidzai.procurement.repository.UserRepository;
import com.vidzai.procurement.service.PurchaseOrderService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/purchase-orders")
public class PurchaseOrderController {
    private final PurchaseOrderService poService;
    private final UserRepository userRepository;

    public PurchaseOrderController(PurchaseOrderService poService, UserRepository userRepository) {
        this.poService = poService;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<List<PurchaseOrder>> getAll() {
        return ResponseEntity.ok(poService.getAllPurchaseOrders());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PurchaseOrder> getById(@PathVariable Long id) {
        return ResponseEntity.ok(poService.getById(id));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<PurchaseOrder> updateStatus(@PathVariable Long id, @RequestParam OrderStatus status, Authentication auth) {
        String username = auth != null ? auth.getName() : "system";
        return ResponseEntity.ok(poService.updateStatus(id, status, username));
    }

    @PostMapping("/{id}/goods-receipt")
    public ResponseEntity<GoodsReceipt> recordReceipt(@PathVariable Long id,
                                                      @Valid @RequestBody GoodsReceiptCreateDto dto,
                                                      Authentication auth) {
        User receiver = auth != null ? userRepository.findByUsername(auth.getName()).orElse(null) : null;
        return ResponseEntity.ok(poService.recordGoodsReceipt(id, dto, receiver));
    }
}
