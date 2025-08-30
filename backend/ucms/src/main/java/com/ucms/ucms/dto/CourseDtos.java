package com.ucms.ucms.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CourseDtos {

    public record CreateOrUpdateCourseRequest(
            @NotBlank String code,
            @NotBlank String title,
            String description,
            Integer credits,
            @NotNull Long instructorId // who teaches this course
    ) {}

    public record CourseResponse(
            Long id,
            String code,
            String title,
            String description,
            Integer credits,
            Long instructorId,
            String instructorName
    ) {}
}
