package com.vidzai.procurement.controller;

import com.vidzai.procurement.entity.Department;
import com.vidzai.procurement.entity.ProcurementCategory;
import com.vidzai.procurement.entity.User;
import com.vidzai.procurement.repository.DepartmentRepository;
import com.vidzai.procurement.repository.ProcurementCategoryRepository;
import com.vidzai.procurement.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/master-data")
public class MasterDataController {
    private final DepartmentRepository departmentRepository;
    private final ProcurementCategoryRepository categoryRepository;
    private final UserRepository userRepository;

    public MasterDataController(DepartmentRepository departmentRepository,
                                ProcurementCategoryRepository categoryRepository,
                                UserRepository userRepository) {
        this.departmentRepository = departmentRepository;
        this.categoryRepository = categoryRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/departments")
    public ResponseEntity<List<Department>> getDepartments() {
        return ResponseEntity.ok(departmentRepository.findAll());
    }

    @GetMapping("/categories")
    public ResponseEntity<List<ProcurementCategory>> getCategories() {
        return ResponseEntity.ok(categoryRepository.findByActiveTrue());
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }
}
