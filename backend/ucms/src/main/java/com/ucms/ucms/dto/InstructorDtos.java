package com.ucms.ucms.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class InstructorDtos {
    public record CreateOrUpdateInstructorRequest(
            @NotBlank String name,
            @Email @NotBlank String email,
            String phone
    ) {}

    public record InstructorResponse(
            Long id, String name, String email, String phone
    ) {}
}
