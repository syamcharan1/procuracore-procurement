package com.vidzai.procurement.repository;

import com.vidzai.procurement.entity.GoodsReceipt;
import com.vidzai.procurement.entity.PurchaseOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface GoodsReceiptRepository extends JpaRepository<GoodsReceipt, Long> {
    List<GoodsReceipt> findByPurchaseOrderOrderByReceivedDateDesc(PurchaseOrder purchaseOrder);
}
