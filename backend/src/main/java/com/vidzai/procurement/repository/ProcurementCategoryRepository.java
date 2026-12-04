package com.vidzai.procurement.repository;

import com.vidzai.procurement.entity.ProcurementCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProcurementCategoryRepository extends JpaRepository<ProcurementCategory, Long> {
    Optional<ProcurementCategory> findByCode(String code);
    List<ProcurementCategory> findByActiveTrue();
}
