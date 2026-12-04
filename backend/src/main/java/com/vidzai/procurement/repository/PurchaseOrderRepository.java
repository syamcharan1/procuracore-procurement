package com.vidzai.procurement.repository;

import com.vidzai.procurement.entity.PurchaseOrder;
import com.vidzai.procurement.entity.Supplier;
import com.vidzai.procurement.enums.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface PurchaseOrderRepository extends JpaRepository<PurchaseOrder, Long> {
    Optional<PurchaseOrder> findByPoNumber(String poNumber);
    List<PurchaseOrder> findBySupplier(Supplier supplier);
    List<PurchaseOrder> findByStatus(OrderStatus status);
    List<PurchaseOrder> findByOrderByCreatedAtDesc();

    long countByStatus(OrderStatus status);

    @Query("SELECT COALESCE(SUM(po.totalAmount), 0) FROM PurchaseOrder po WHERE po.status != 'CANCELLED'")
    BigDecimal calculateTotalCommittedSpend();
}
