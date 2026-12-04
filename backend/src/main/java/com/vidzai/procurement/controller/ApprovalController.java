package com.vidzai.procurement.controller;

import com.vidzai.procurement.dto.ApprovalActionDto;
import com.vidzai.procurement.entity.PurchaseRequisition;
import com.vidzai.procurement.entity.User;
import com.vidzai.procurement.repository.UserRepository;
import com.vidzai.procurement.service.ApprovalWorkflowEngine;
import com.vidzai.procurement.service.RequisitionService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/approvals")
public class ApprovalController {
    private final ApprovalWorkflowEngine workflowEngine;
    private final RequisitionService requisitionService;
    private final UserRepository userRepository;

    public ApprovalController(ApprovalWorkflowEngine workflowEngine,
                              RequisitionService requisitionService,
                              UserRepository userRepository) {
        this.workflowEngine = workflowEngine;
        this.requisitionService = requisitionService;
        this.userRepository = userRepository;
    }

    @GetMapping("/inbox")
    public ResponseEntity<List<PurchaseRequisition>> getApprovalInbox() {
        return ResponseEntity.ok(requisitionService.getPendingApprovals());
    }

    @PostMapping("/{prId}/action")
    public ResponseEntity<PurchaseRequisition> processAction(@PathVariable Long prId,
                                                             @Valid @RequestBody ApprovalActionDto dto,
                                                             Authentication auth) {
        String username = (auth != null && auth.getName() != null) ? auth.getName() : "admin";
        User approver = userRepository.findByUsername(username)
                .orElseGet(() -> userRepository.findAll().get(0));
        return ResponseEntity.ok(workflowEngine.processApproval(prId, approver, dto.getAction(), dto.getComments()));
    }
}
