package com.vidzai.procurement.controller;

import com.vidzai.procurement.dto.SupplierDto;
import com.vidzai.procurement.entity.Supplier;
import com.vidzai.procurement.enums.ComplianceStatus;
import com.vidzai.procurement.service.SupplierService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/suppliers")
public class SupplierController {
    private final SupplierService supplierService;

    public SupplierController(SupplierService supplierService) {
        this.supplierService = supplierService;
    }

    @GetMapping
    public ResponseEntity<List<Supplier>> getAllSuppliers() {
        return ResponseEntity.ok(supplierService.getAllSuppliers());
    }

    @GetMapping("/active")
    public ResponseEntity<List<Supplier>> getActiveSuppliers() {
        return ResponseEntity.ok(supplierService.getActiveSuppliers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Supplier> getSupplier(@PathVariable Long id) {
        return ResponseEntity.ok(supplierService.getSupplierById(id));
    }

    @PostMapping
    public ResponseEntity<Supplier> createSupplier(@Valid @RequestBody SupplierDto dto, Authentication auth) {
        String user = auth != null ? auth.getName() : "system";
        return ResponseEntity.ok(supplierService.createSupplier(dto, user));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Supplier> updateSupplier(@PathVariable Long id, @Valid @RequestBody SupplierDto dto, Authentication auth) {
        String user = auth != null ? auth.getName() : "system";
        return ResponseEntity.ok(supplierService.updateSupplier(id, dto, user));
    }

    @PatchMapping("/{id}/compliance")
    public ResponseEntity<Supplier> updateCompliance(@PathVariable Long id, @RequestParam ComplianceStatus status, Authentication auth) {
        String user = auth != null ? auth.getName() : "system";
        return ResponseEntity.ok(supplierService.updateComplianceStatus(id, status, user));
    }
}
