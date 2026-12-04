package com.vidzai.procurement.dto;

import com.vidzai.procurement.enums.Priority;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.List;

public class RequisitionCreateDto {
    @NotBlank
    private String title;
    private String justification;
    @NotNull
    private Priority priority = Priority.MEDIUM;
    private Long departmentId;
    private LocalDate requiredDate;
    @NotEmpty
    private List<RequisitionItemDto> items;

    public RequisitionCreateDto() {}

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getJustification() { return justification; }
    public void setJustification(String justification) { this.justification = justification; }
    public Priority getPriority() { return priority; }
    public void setPriority(Priority priority) { this.priority = priority; }
    public Long getDepartmentId() { return departmentId; }
    public void setDepartmentId(Long departmentId) { this.departmentId = departmentId; }
    public LocalDate getRequiredDate() { return requiredDate; }
    public void setRequiredDate(LocalDate requiredDate) { this.requiredDate = requiredDate; }
    public List<RequisitionItemDto> getItems() { return items; }
    public void setItems(List<RequisitionItemDto> items) { this.items = items; }
}
