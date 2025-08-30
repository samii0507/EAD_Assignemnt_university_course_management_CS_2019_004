package com.ucms.ucms.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ucms.ucms.dto.AuthDtos.*;
import com.ucms.ucms.dto.AuthDtos.LoginRequest;
import com.ucms.ucms.dto.AuthDtos.RegisterRequest;
import com.ucms.ucms.dto.AuthDtos.UserResponse;
import com.ucms.ucms.exception.BadRequestException;
import com.ucms.ucms.model.User;
import com.ucms.ucms.service.UserService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin
public class AuthController {

    private final UserService userService;

    @PostMapping("/register")
    public UserResponse register(@RequestBody @Valid RegisterRequest req) {
        boolean admin = req.adminPrivilege() != null && req.adminPrivilege();
        User u = userService.register(req.email(), req.username(), req.password(), admin);
        return new UserResponse(u.getId(), u.getEmail(), u.getUsername(), u.isAdminPrivilege());
    }

    // Plain login (no JWT). Returns the profile if email+password match.
    @PostMapping("/login")
    public UserResponse login(@RequestBody @Valid LoginRequest req) {
        User u = userService.findByEmail(req.email())
                .orElseThrow(() -> new BadRequestException("Invalid email or password"));
        if (!u.getPassword().equals(req.password())) {
            throw new BadRequestException("Invalid email or password");
        }
        return new UserResponse(u.getId(), u.getEmail(), u.getUsername(), u.isAdminPrivilege());
    }
}
