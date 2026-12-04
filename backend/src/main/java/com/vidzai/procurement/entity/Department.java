package com.vidzai.procurement.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "departments")
public class Department {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String code;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(length = 50)
    private String costCenterCode;

    @Column(precision = 14, scale = 2)
    private BigDecimal annualBudget = BigDecimal.ZERO;

    @Column(precision = 14, scale = 2)
    private BigDecimal currentSpend = BigDecimal.ZERO;

    public Department() {}

    public Department(String code, String name, String costCenterCode, BigDecimal annualBudget) {
        this.code = code;
        this.name = name;
        this.costCenterCode = costCenterCode;
        this.annualBudget = annualBudget;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCostCenterCode() { return costCenterCode; }
    public void setCostCenterCode(String costCenterCode) { this.costCenterCode = costCenterCode; }

    public BigDecimal getAnnualBudget() { return annualBudget; }
    public void setAnnualBudget(BigDecimal annualBudget) { this.annualBudget = annualBudget; }

    public BigDecimal getCurrentSpend() { return currentSpend; }
    public void setCurrentSpend(BigDecimal currentSpend) { this.currentSpend = currentSpend; }
}
