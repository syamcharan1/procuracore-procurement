package com.vidzai.procurement.dto;

import java.math.BigDecimal;

public class ChartDataDto {
    private String name;
    private BigDecimal value;
    private Long count;

    public ChartDataDto() {}
    public ChartDataDto(String name, BigDecimal value) {
        this.name = name;
        this.value = value;
    }
    public ChartDataDto(String name, BigDecimal value, Long count) {
        this.name = name;
        this.value = value;
        this.count = count;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public BigDecimal getValue() { return value; }
    public void setValue(BigDecimal value) { this.value = value; }
    public Long getCount() { return count; }
    public void setCount(Long count) { this.count = count; }
}
