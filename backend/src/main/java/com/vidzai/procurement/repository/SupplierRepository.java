package com.vidzai.procurement.repository;

import com.vidzai.procurement.entity.Supplier;
import com.vidzai.procurement.enums.ComplianceStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface SupplierRepository extends JpaRepository<Supplier, Long> {
    Optional<Supplier> findByCode(String code);
    List<Supplier> findByActiveTrue();
    List<Supplier> findByComplianceStatus(ComplianceStatus status);
    List<Supplier> findByNameContainingIgnoreCaseOrCodeContainingIgnoreCase(String name, String code);
}
