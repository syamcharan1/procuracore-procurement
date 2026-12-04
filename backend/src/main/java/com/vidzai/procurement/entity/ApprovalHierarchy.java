package com.vidzai.procurement.entity;

import com.vidzai.procurement.enums.Role;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "approval_hierarchies")
public class ApprovalHierarchy {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "department_id")
    private Department department; // null means all departments

    @Column(nullable = false)
    private Integer level; // 1, 2, 3...

    @Column(nullable = false, length = 100)
    private String stepName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private Role requiredRole;

    @Column(precision = 14, scale = 2, nullable = false)
    private BigDecimal minAmount = BigDecimal.ZERO;

    @Column(precision = 14, scale = 2)
    private BigDecimal maxAmount; // null means unbounded

    public ApprovalHierarchy() {}

    public ApprovalHierarchy(Department department, Integer level, String stepName, Role requiredRole, BigDecimal minAmount, BigDecimal maxAmount) {
        this.department = department;
        this.level = level;
        this.stepName = stepName;
        this.requiredRole = requiredRole;
        this.minAmount = minAmount;
        this.maxAmount = maxAmount;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Department getDepartment() { return department; }
    public void setDepartment(Department department) { this.department = department; }

    public Integer getLevel() { return level; }
    public void setLevel(Integer level) { this.level = level; }

    public String getStepName() { return stepName; }
    public void setStepName(String stepName) { this.stepName = stepName; }

    public Role getRequiredRole() { return requiredRole; }
    public void setRequiredRole(Role requiredRole) { this.requiredRole = requiredRole; }

    public BigDecimal getMinAmount() { return minAmount; }
    public void setMinAmount(BigDecimal minAmount) { this.minAmount = minAmount; }

    public BigDecimal getMaxAmount() { return maxAmount; }
    public void setMaxAmount(BigDecimal maxAmount) { this.maxAmount = maxAmount; }
}
