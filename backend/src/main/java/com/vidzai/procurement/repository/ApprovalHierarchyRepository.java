package com.vidzai.procurement.repository;

import com.vidzai.procurement.entity.ApprovalHierarchy;
import com.vidzai.procurement.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ApprovalHierarchyRepository extends JpaRepository<ApprovalHierarchy, Long> {
    List<ApprovalHierarchy> findByDepartmentOrderByLevelAsc(Department department);

    @Query("SELECT h FROM ApprovalHierarchy h WHERE (h.department = :department OR h.department IS NULL) " +
           "AND h.minAmount <= :amount " +
           "AND (h.maxAmount IS NULL OR h.maxAmount >= :amount) " +
           "ORDER BY h.level ASC")
    List<ApprovalHierarchy> findApplicableHierarchies(@Param("department") Department department, @Param("amount") BigDecimal amount);
}
