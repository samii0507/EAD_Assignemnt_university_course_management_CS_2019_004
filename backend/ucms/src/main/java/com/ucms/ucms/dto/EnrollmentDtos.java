package com.ucms.ucms.dto;

public class EnrollmentDtos {
    public record EnrollRequest(Long studentId, Long courseId) {}
    public record EnrollmentResponse(
            Long id, Long studentId, String studentUsername,
            Long courseId, String courseCode, String courseTitle
    ) {}
}
