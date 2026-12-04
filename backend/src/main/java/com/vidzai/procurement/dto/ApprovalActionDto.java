package com.vidzai.procurement.dto;

import jakarta.validation.constraints.NotBlank;

public class ApprovalActionDto {
    @NotBlank
    private String action; // "APPROVE" or "REJECT"
    private String comments;

    public ApprovalActionDto() {}
    public ApprovalActionDto(String action, String comments) {
        this.action = action;
        this.comments = comments;
    }

    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }
    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }
}
