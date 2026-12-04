package com.vidzai.procurement.service;

import com.vidzai.procurement.entity.*;
import com.vidzai.procurement.enums.*;
import com.vidzai.procurement.exception.WorkflowException;
import com.vidzai.procurement.repository.*;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ApprovalWorkflowEngine {
    private final ApprovalHierarchyRepository hierarchyRepository;
    private final ApprovalStepRepository stepRepository;
    private final PurchaseRequisitionRepository requisitionRepository;
    private final PurchaseOrderService purchaseOrderService;
    private final AuditService auditService;

    public ApprovalWorkflowEngine(ApprovalHierarchyRepository hierarchyRepository,
                                  ApprovalStepRepository stepRepository,
                                  PurchaseRequisitionRepository requisitionRepository,
                                  @Lazy PurchaseOrderService purchaseOrderService,
                                  AuditService auditService) {
        this.hierarchyRepository = hierarchyRepository;
        this.stepRepository = stepRepository;
        this.requisitionRepository = requisitionRepository;
        this.purchaseOrderService = purchaseOrderService;
        this.auditService = auditService;
    }

    @Transactional
    public void generateApprovalSteps(PurchaseRequisition pr) {
        ApprovalStep step1 = new ApprovalStep();
        step1.setLevel(1);
        step1.setStepName("Department Manager Review");
        step1.setRequiredRole(Role.ROLE_APPROVER);
        step1.setStatus(ApprovalStatus.PENDING);
        pr.addApprovalStep(step1);

        if (pr.getTotalAmount().compareTo(BigDecimal.valueOf(10000)) >= 0) {
            ApprovalStep step2 = new ApprovalStep();
            step2.setLevel(2);
            step2.setStepName("Finance Controller Approval");
            step2.setRequiredRole(Role.ROLE_PROCUREMENT_OFFICER);
            step2.setStatus(ApprovalStatus.PENDING);
            pr.addApprovalStep(step2);
        }

        if (pr.getTotalAmount().compareTo(BigDecimal.valueOf(50000)) >= 0) {
            ApprovalStep step3 = new ApprovalStep();
            step3.setLevel(3);
            step3.setStepName("Executive Board Authorization");
            step3.setRequiredRole(Role.ROLE_ADMIN);
            step3.setStatus(ApprovalStatus.PENDING);
            pr.addApprovalStep(step3);
        }

        pr.setCurrentApprovalLevel(1);
    }

    @Transactional
    public PurchaseRequisition processApproval(Long prId, User approver, String action, String comments) {
        PurchaseRequisition pr = requisitionRepository.findById(prId)
                .orElseThrow(() -> new WorkflowException("Requisition not found with id: " + prId));

        if (pr.getStatus() != RequisitionStatus.PENDING_APPROVAL) {
            throw new WorkflowException("Requisition " + pr.getPrNumber() + " is not pending approval.");
        }

        List<ApprovalStep> steps = pr.getApprovalSteps();

        // Find active pending step
        ApprovalStep currentStep = steps.stream()
                .filter(s -> s.getStatus() == ApprovalStatus.PENDING)
                .min(java.util.Comparator.comparing(ApprovalStep::getLevel))
                .orElseThrow(() -> new WorkflowException("No pending approval steps found."));

        int currentLevel = currentStep.getLevel();

        if ("REJECT".equalsIgnoreCase(action)) {
            currentStep.setStatus(ApprovalStatus.REJECTED);
            currentStep.setActionBy(approver);
            currentStep.setComments(comments != null ? comments : "Rejected by approver");
            currentStep.setActionTimestamp(LocalDateTime.now());
            stepRepository.save(currentStep);

            pr.setStatus(RequisitionStatus.REJECTED);
            pr.setUpdatedAt(LocalDateTime.now());
            PurchaseRequisition saved = requisitionRepository.save(pr);

            auditService.log("PR_REJECTED", "REQUISITION", pr.getId(), approver.getUsername(), approver.getRole().name(),
                    "Requisition " + pr.getPrNumber() + " rejected at level " + currentLevel + ". Reason: " + comments);
            return saved;
        }

        if ("APPROVE".equalsIgnoreCase(action)) {
            currentStep.setStatus(ApprovalStatus.APPROVED);
            currentStep.setActionBy(approver);
            currentStep.setComments(comments != null ? comments : "Approved");
            currentStep.setActionTimestamp(LocalDateTime.now());
            stepRepository.save(currentStep);

            // Check if there is another pending level
            java.util.Optional<ApprovalStep> nextStepOpt = steps.stream()
                    .filter(s -> s.getStatus() == ApprovalStatus.PENDING)
                    .min(java.util.Comparator.comparing(ApprovalStep::getLevel));

            if (nextStepOpt.isPresent()) {
                ApprovalStep nextStep = nextStepOpt.get();
                pr.setCurrentApprovalLevel(nextStep.getLevel());
                pr.setUpdatedAt(LocalDateTime.now());
                auditService.log("PR_LEVEL_APPROVED", "REQUISITION", pr.getId(), approver.getUsername(), approver.getRole().name(),
                        "Requisition " + pr.getPrNumber() + " approved at level " + currentLevel + ". Moving to level " + nextStep.getLevel() + " (" + nextStep.getStepName() + ")");
            } else {
                // Final Approval Completed!
                pr.setStatus(RequisitionStatus.APPROVED);
                pr.setUpdatedAt(LocalDateTime.now());
                auditService.log("PR_FINAL_APPROVED", "REQUISITION", pr.getId(), approver.getUsername(), approver.getRole().name(),
                        "Requisition " + pr.getPrNumber() + " received final approval! Generating Purchase Order.");
                
                // Auto generate Purchase Order
                purchaseOrderService.createPurchaseOrderFromRequisition(pr, approver);
            }

            return requisitionRepository.save(pr);
        }

        throw new WorkflowException("Unsupported approval action: " + action + ". Use APPROVE or REJECT.");
    }
}
