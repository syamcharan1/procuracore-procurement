package com.vidzai.procurement.controller;

import com.vidzai.procurement.entity.AuditLog;
import com.vidzai.procurement.service.AuditService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/audit-logs")
public class AuditLogController {
    private final AuditService auditService;

    public AuditLogController(AuditService auditService) {
        this.auditService = auditService;
    }

    @GetMapping
    public ResponseEntity<List<AuditLog>> getRecentLogs() {
        return ResponseEntity.ok(auditService.getRecentLogs());
    }

    @GetMapping("/entity/{type}/{id}")
    public ResponseEntity<List<AuditLog>> getLogsForEntity(@PathVariable String type, @PathVariable Long id) {
        return ResponseEntity.ok(auditService.getLogsForEntity(type, id));
    }
}
