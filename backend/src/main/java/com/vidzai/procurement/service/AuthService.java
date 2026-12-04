package com.vidzai.procurement.service;

import com.vidzai.procurement.config.JwtUtils;
import com.vidzai.procurement.dto.AuthRequest;
import com.vidzai.procurement.dto.AuthResponse;
import com.vidzai.procurement.dto.SignupRequest;
import com.vidzai.procurement.entity.Department;
import com.vidzai.procurement.entity.User;
import com.vidzai.procurement.enums.Role;
import com.vidzai.procurement.exception.ResourceNotFoundException;
import com.vidzai.procurement.repository.DepartmentRepository;
import com.vidzai.procurement.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final DepartmentRepository departmentRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;
    private final AuditService auditService;

    public AuthService(UserRepository userRepository,
                       DepartmentRepository departmentRepository,
                       PasswordEncoder passwordEncoder,
                       JwtUtils jwtUtils,
                       AuditService auditService) {
        this.userRepository = userRepository;
        this.departmentRepository = departmentRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtils = jwtUtils;
        this.auditService = auditService;
    }

    public AuthResponse authenticate(AuthRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + request.getUsername()));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Invalid username or password");
        }

        String jwt = jwtUtils.generateTokenFromUsername(user.getUsername());
        String deptName = user.getDepartment() != null ? user.getDepartment().getName() : "Enterprise";

        auditService.log("USER_LOGIN", "USER", user.getId(), user.getUsername(), user.getRole().name(), "Logged into Procurement Portal");

        return new AuthResponse(jwt, user.getId(), user.getUsername(), user.getFullName(), user.getEmail(), user.getRole(), deptName);
    }

    public AuthResponse register(SignupRequest request) {
        String username = request.getUsername().trim();
        String email = request.getEmail().trim().toLowerCase();

        if (Boolean.TRUE.equals(userRepository.existsByUsername(username))) {
            throw new IllegalArgumentException("Username is already taken: " + username);
        }
        if (Boolean.TRUE.equals(userRepository.existsByEmail(email))) {
            throw new IllegalArgumentException("Email is already registered: " + email);
        }

        Role assignedRole = request.getRole() != null ? request.getRole() : Role.ROLE_REQUESTER;
        Department department = null;
        if (request.getDepartmentCode() != null && !request.getDepartmentCode().isBlank()) {
            department = departmentRepository.findByCode(request.getDepartmentCode().trim()).orElse(null);
        }
        if (department == null) {
            department = departmentRepository.findAll().stream().findFirst().orElse(null);
        }

        User user = new User(
                username,
                passwordEncoder.encode(request.getPassword()),
                request.getFullName().trim(),
                email,
                assignedRole,
                department
        );
        user = userRepository.save(user);

        String jwt = jwtUtils.generateTokenFromUsername(user.getUsername());
        String deptName = user.getDepartment() != null ? user.getDepartment().getName() : "Enterprise";

        auditService.log("USER_SIGNUP", "USER", user.getId(), user.getUsername(), user.getRole().name(), "Registered new account in Procurement Portal");

        return new AuthResponse(jwt, user.getId(), user.getUsername(), user.getFullName(), user.getEmail(), user.getRole(), deptName);
    }
}
