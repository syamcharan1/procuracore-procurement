package com.vidzai.procurement.service;

import com.vidzai.procurement.dto.SupplierDto;
import com.vidzai.procurement.entity.Supplier;
import com.vidzai.procurement.enums.ComplianceStatus;
import com.vidzai.procurement.exception.ResourceNotFoundException;
import com.vidzai.procurement.repository.SupplierRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SupplierService {
    private final SupplierRepository supplierRepository;
    private final AuditService auditService;

    public SupplierService(SupplierRepository supplierRepository, AuditService auditService) {
        this.supplierRepository = supplierRepository;
        this.auditService = auditService;
    }

    public List<Supplier> getAllSuppliers() {
        return supplierRepository.findAll();
    }

    public List<Supplier> getActiveSuppliers() {
        return supplierRepository.findByActiveTrue();
    }

    public Supplier getSupplierById(Long id) {
        return supplierRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Supplier not found with id: " + id));
    }

    @Transactional
    public Supplier createSupplier(SupplierDto dto, String performedBy) {
        Supplier s = new Supplier();
        s.setCode(dto.getCode());
        s.setName(dto.getName());
        s.setContactPerson(dto.getContactPerson());
        s.setEmail(dto.getEmail());
        s.setPhone(dto.getPhone());
        s.setAddress(dto.getAddress());
        s.setTaxId(dto.getTaxId());
        s.setPaymentTerms(dto.getPaymentTerms() != null ? dto.getPaymentTerms() : "Net 30");
        s.setRating(dto.getRating() != null ? dto.getRating() : 4.5);
        s.setComplianceStatus(dto.getComplianceStatus() != null ? dto.getComplianceStatus() : ComplianceStatus.COMPLIANT);
        s.setActive(true);

        Supplier saved = supplierRepository.save(s);
        auditService.log("SUPPLIER_REGISTERED", "SUPPLIER", saved.getId(), performedBy, "ADMIN", "Registered supplier: " + saved.getName());
        return saved;
    }

    @Transactional
    public Supplier updateSupplier(Long id, SupplierDto dto, String performedBy) {
        Supplier s = getSupplierById(id);
        s.setName(dto.getName());
        s.setContactPerson(dto.getContactPerson());
        s.setEmail(dto.getEmail());
        s.setPhone(dto.getPhone());
        s.setAddress(dto.getAddress());
        s.setTaxId(dto.getTaxId());
        if (dto.getPaymentTerms() != null) s.setPaymentTerms(dto.getPaymentTerms());
        if (dto.getRating() != null) s.setRating(dto.getRating());
        if (dto.getComplianceStatus() != null) s.setComplianceStatus(dto.getComplianceStatus());

        Supplier updated = supplierRepository.save(s);
        auditService.log("SUPPLIER_UPDATED", "SUPPLIER", updated.getId(), performedBy, "ADMIN", "Updated supplier: " + updated.getName());
        return updated;
    }

    @Transactional
    public Supplier updateComplianceStatus(Long id, ComplianceStatus status, String performedBy) {
        Supplier s = getSupplierById(id);
        s.setComplianceStatus(status);
        Supplier saved = supplierRepository.save(s);
        auditService.log("SUPPLIER_COMPLIANCE_CHANGED", "SUPPLIER", saved.getId(), performedBy, "COMPLIANCE_OFFICER", "Status updated to " + status);
        return saved;
    }
}
