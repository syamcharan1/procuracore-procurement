package com.vidzai.procurement.controller;

import com.vidzai.procurement.dto.AuthRequest;
import com.vidzai.procurement.dto.AuthResponse;
import com.vidzai.procurement.dto.SignupRequest;
import com.vidzai.procurement.entity.User;
import com.vidzai.procurement.repository.UserRepository;
import com.vidzai.procurement.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;
    private final UserRepository userRepository;

    public AuthController(AuthService authService, UserRepository userRepository) {
        this.authService = authService;
        this.userRepository = userRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest request) {
        return ResponseEntity.ok(authService.authenticate(request));
    }

    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> signup(@Valid @RequestBody SignupRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.badRequest().body("Not authenticated");
        }
        User user = userRepository.findByUsername(userDetails.getUsername()).orElse(null);
        return ResponseEntity.ok(user);
    }
}
