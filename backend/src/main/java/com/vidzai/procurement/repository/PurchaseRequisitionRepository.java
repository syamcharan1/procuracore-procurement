package com.vidzai.procurement.repository;

import com.vidzai.procurement.entity.Department;
import com.vidzai.procurement.entity.PurchaseRequisition;
import com.vidzai.procurement.entity.User;
import com.vidzai.procurement.enums.RequisitionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PurchaseRequisitionRepository extends JpaRepository<PurchaseRequisition, Long> {
    Optional<PurchaseRequisition> findByPrNumber(String prNumber);
    List<PurchaseRequisition> findByRequester(User requester);
    List<PurchaseRequisition> findByDepartment(Department department);
    List<PurchaseRequisition> findByStatus(RequisitionStatus status);
    List<PurchaseRequisition> findByOrderByCreatedAtDesc();
    
    long countByStatus(RequisitionStatus status);

    @Query("SELECT r FROM PurchaseRequisition r WHERE r.status = 'PENDING_APPROVAL' ORDER BY r.createdAt ASC")
    List<PurchaseRequisition> findPendingApprovals();
}
