package com.vidzai.procurement.controller;

import com.vidzai.procurement.dto.RequisitionCreateDto;
import com.vidzai.procurement.entity.PurchaseRequisition;
import com.vidzai.procurement.entity.User;
import com.vidzai.procurement.repository.UserRepository;
import com.vidzai.procurement.service.RequisitionService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requisitions")
public class RequisitionController {
    private final RequisitionService requisitionService;
    private final UserRepository userRepository;

    public RequisitionController(RequisitionService requisitionService, UserRepository userRepository) {
        this.requisitionService = requisitionService;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<List<PurchaseRequisition>> getAll() {
        return ResponseEntity.ok(requisitionService.getAllRequisitions());
    }

    @GetMapping("/pending")
    public ResponseEntity<List<PurchaseRequisition>> getPending() {
        return ResponseEntity.ok(requisitionService.getPendingApprovals());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PurchaseRequisition> getById(@PathVariable Long id) {
        return ResponseEntity.ok(requisitionService.getById(id));
    }

    @PostMapping
    public ResponseEntity<PurchaseRequisition> create(@Valid @RequestBody RequisitionCreateDto dto, Authentication auth) {
        String username = (auth != null && auth.getName() != null) ? auth.getName() : "requester.arun";
        User requester = userRepository.findByUsername(username)
                .orElseGet(() -> userRepository.findAll().get(0));
        return ResponseEntity.ok(requisitionService.createRequisition(dto, requester));
    }

    @PatchMapping("/{id}/deliver")
    public ResponseEntity<PurchaseRequisition> markDelivered(@PathVariable Long id, Authentication auth) {
        String username = (auth != null && auth.getName() != null) ? auth.getName() : "requester.arun";
        User user = userRepository.findByUsername(username)
                .orElseGet(() -> userRepository.findAll().get(0));
        return ResponseEntity.ok(requisitionService.markAsDelivered(id, user));
    }
}
