package com.ucms.ucms.controller;

import java.util.List;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ucms.ucms.dto.CourseDtos.*;
import com.ucms.ucms.dto.CourseDtos.CourseResponse;
import com.ucms.ucms.dto.CourseDtos.CreateOrUpdateCourseRequest;
import com.ucms.ucms.exception.NotFoundException;
import com.ucms.ucms.model.Course;
import com.ucms.ucms.model.Instructor;
import com.ucms.ucms.service.CourseService;
import com.ucms.ucms.service.InstructorService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
@CrossOrigin
public class CourseController {

    private final CourseService courseService;
    private final InstructorService instructorService;

    @PostMapping
    public CourseResponse create(@RequestBody @Valid CreateOrUpdateCourseRequest req) {
        Instructor instructor = instructorService.getById(req.instructorId());
        Course c = Course.builder()
                .code(req.code())
                .title(req.title())
                .description(req.description())
                .credits(req.credits())
                .instructor(instructor)
                .build();
        c = courseService.create(c);
        return map(c);
    }

    @PutMapping("/{id}")
    public CourseResponse update(@PathVariable Long id, @RequestBody @Valid CreateOrUpdateCourseRequest req) {
        Instructor instructor = instructorService.getById(req.instructorId());
        Course update = Course.builder()
                .id(id)
                .code(req.code())
                .title(req.title())
                .description(req.description())
                .credits(req.credits())
                .instructor(instructor)
                .build();
        Course saved = courseService.update(id, update);
        return map(saved);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        courseService.delete(id);
    }

    @GetMapping("/{id}")
    public CourseResponse get(@PathVariable Long id) {
        return map(courseService.getById(id));
    }

    // 🔁 CHANGED: return DTOs, not entities
    @GetMapping
    @Transactional(readOnly = true)
    public List<CourseResponse> list(@RequestParam(required = false) String q) {
        return courseService.search(q)
                .stream().map(this::mapSafe).toList();
    }

    private CourseResponse map(Course c) {
        if (c.getInstructor() == null) throw new NotFoundException("Instructor not set");
        return new CourseResponse(
                c.getId(), c.getCode(), c.getTitle(), c.getDescription(), c.getCredits(),
                c.getInstructor().getId(), c.getInstructor().getName()
        );
    }

    // safe mapper (handles null instructor & avoids lazy-serialization)
    private CourseResponse mapSafe(Course c) {
        Long instructorId = (c.getInstructor() != null) ? c.getInstructor().getId() : null;
        String instructorName = (c.getInstructor() != null) ? c.getInstructor().getName() : null;
        return new CourseResponse(
                c.getId(), c.getCode(), c.getTitle(), c.getDescription(), c.getCredits(),
                instructorId, instructorName
        );
    }
}
