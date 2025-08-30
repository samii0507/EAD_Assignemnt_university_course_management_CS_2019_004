package com.ucms.ucms.dto;

public class ResultDtos {
    public record UpsertResultRequest(Long enrollmentId, Integer marks, String grade) {}
    public record ResultResponse(
            Long id, Long enrollmentId, Long studentId, String studentUsername,
            Long courseId, String courseCode, String courseTitle,
            Double marks, String grade
    ) {}
}
