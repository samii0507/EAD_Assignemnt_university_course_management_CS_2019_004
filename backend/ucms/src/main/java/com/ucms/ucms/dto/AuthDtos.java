package com.ucms.ucms.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class AuthDtos {

    public record RegisterRequest(
            @Email @NotBlank String email,
            @NotBlank String username,
            @NotBlank String password,
            Boolean adminPrivilege // optional, default false
    ) {}

    public record LoginRequest(
            @Email @NotBlank String email,
            @NotBlank String password
    ) {}

    public record UserResponse(
            Long id,
            String email,
            String username,
            boolean adminPrivilege
    ) {}
}
