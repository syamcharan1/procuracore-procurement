package com.vidzai.procurement.repository;

import com.vidzai.procurement.entity.OrderItem;
import com.vidzai.procurement.entity.PurchaseOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findByPurchaseOrder(PurchaseOrder purchaseOrder);
}
