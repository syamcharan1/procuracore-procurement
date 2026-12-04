package com.vidzai.procurement.dto;

import java.math.BigDecimal;
import java.util.List;

public class AnalyticsDashboardDto {
    private BigDecimal totalSpendYtd = BigDecimal.ZERO;
    private BigDecimal pendingApprovalSpend = BigDecimal.ZERO;
    private long totalRequisitions;
    private long pendingApprovalsCount;
    private long activePurchaseOrdersCount;
    private long activeSuppliersCount;
    private double avgApprovalCycleDays;

    private List<ChartDataDto> spendByCategory;
    private List<ChartDataDto> spendByDepartment;
    private List<ChartDataDto> monthlySpendTrend;
    private List<ChartDataDto> topSuppliersBySpend;

    public AnalyticsDashboardDto() {}

    public BigDecimal getTotalSpendYtd() { return totalSpendYtd; }
    public void setTotalSpendYtd(BigDecimal totalSpendYtd) { this.totalSpendYtd = totalSpendYtd; }
    public BigDecimal getPendingApprovalSpend() { return pendingApprovalSpend; }
    public void setPendingApprovalSpend(BigDecimal pendingApprovalSpend) { this.pendingApprovalSpend = pendingApprovalSpend; }
    public long getTotalRequisitions() { return totalRequisitions; }
    public void setTotalRequisitions(long totalRequisitions) { this.totalRequisitions = totalRequisitions; }
    public long getPendingApprovalsCount() { return pendingApprovalsCount; }
    public void setPendingApprovalsCount(long pendingApprovalsCount) { this.pendingApprovalsCount = pendingApprovalsCount; }
    public long getActivePurchaseOrdersCount() { return activePurchaseOrdersCount; }
    public void setActivePurchaseOrdersCount(long activePurchaseOrdersCount) { this.activePurchaseOrdersCount = activePurchaseOrdersCount; }
    public long getActiveSuppliersCount() { return activeSuppliersCount; }
    public void setActiveSuppliersCount(long activeSuppliersCount) { this.activeSuppliersCount = activeSuppliersCount; }
    public double getAvgApprovalCycleDays() { return avgApprovalCycleDays; }
    public void setAvgApprovalCycleDays(double avgApprovalCycleDays) { this.avgApprovalCycleDays = avgApprovalCycleDays; }
    public List<ChartDataDto> getSpendByCategory() { return spendByCategory; }
    public void setSpendByCategory(List<ChartDataDto> spendByCategory) { this.spendByCategory = spendByCategory; }
    public List<ChartDataDto> getSpendByDepartment() { return spendByDepartment; }
    public void setSpendByDepartment(List<ChartDataDto> spendByDepartment) { this.spendByDepartment = spendByDepartment; }
    public List<ChartDataDto> getMonthlySpendTrend() { return monthlySpendTrend; }
    public void setMonthlySpendTrend(List<ChartDataDto> monthlySpendTrend) { this.monthlySpendTrend = monthlySpendTrend; }
    public List<ChartDataDto> getTopSuppliersBySpend() { return topSuppliersBySpend; }
    public void setTopSuppliersBySpend(List<ChartDataDto> topSuppliersBySpend) { this.topSuppliersBySpend = topSuppliersBySpend; }
}
