package com.ucms.ucms.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ucms.ucms.dto.EnrollmentDtos.EnrollRequest;
import com.ucms.ucms.dto.EnrollmentDtos.EnrollmentResponse;
import com.ucms.ucms.model.Enrollment;
import com.ucms.ucms.service.CourseService;
import com.ucms.ucms.service.EnrollmentService;
import com.ucms.ucms.service.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/enrollments")
@RequiredArgsConstructor
@CrossOrigin
public class EnrollmentController {

    private final EnrollmentService enrollmentService;
    private final UserService userService;
    private final CourseService courseService;

    // WRITE => no readOnly flag
    @PostMapping("/enroll")
    public EnrollmentResponse enroll(@RequestBody EnrollRequest req) {
        Enrollment e = enrollmentService.enroll(req.studentId(), req.courseId());
        return toDto(e); // safe mapper (re-fetches entities)
    }

    // WRITE => no readOnly flag
    @PostMapping("/drop")
    public void drop(@RequestBody EnrollRequest req) {
        enrollmentService.drop(req.studentId(), req.courseId());
    }

    @GetMapping("/by-student/{studentId}")
@org.springframework.transaction.annotation.Transactional(readOnly = true)
public List<EnrollmentResponse> byStudent(@PathVariable Long studentId) {
    return enrollmentService.listByStudent(studentId)
            .stream()
            .map(this::toDto)
            .toList();
}

@GetMapping("/by-course/{courseId}")
@org.springframework.transaction.annotation.Transactional(readOnly = true)
public List<EnrollmentResponse> byCourse(@PathVariable Long courseId) {
    return enrollmentService.listByCourse(courseId)
            .stream()
            .map(this::toDto)
            .toList();
}

    private EnrollmentResponse toDto(Enrollment e) {
        Long sid = (e.getStudent() != null) ? e.getStudent().getId() : null;
        Long cid = (e.getCourse()  != null) ? e.getCourse().getId()  : null;

        var s = (sid != null) ? userService.getById(sid)   : null;
        var c = (cid != null) ? courseService.getById(cid) : null;

        return new EnrollmentResponse(
                e.getId(),
                sid,
                (s != null) ? s.getUsername() : null,
                cid,
                (c != null) ? c.getCode() : null,
                (c != null) ? c.getTitle() : null
        );
    }
}