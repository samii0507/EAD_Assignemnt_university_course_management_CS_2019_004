package com.ucms.ucms.controller;

import java.util.List;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ucms.ucms.dto.ResultDtos.ResultResponse;
import com.ucms.ucms.dto.ResultDtos.UpsertResultRequest;
import com.ucms.ucms.model.Result;
import com.ucms.ucms.service.ResultService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/results")
@RequiredArgsConstructor
@CrossOrigin
public class ResultController {

    private final ResultService resultService;

    @PostMapping("/upsert")
    public ResultResponse upsert(@RequestBody @Valid UpsertResultRequest req) {
        Result r = resultService.upsertForEnrollment(req.enrollmentId(), req.marks(), req.grade());
        return mapSafe(r);
    }

    // ✅ return DTOs, not entities
    @GetMapping("/by-student/{studentId}")
    @Transactional(readOnly = true)
    public List<ResultResponse> byStudent(@PathVariable Long studentId) {
        return resultService.listByStudent(studentId)
                .stream().map(this::mapSafe).toList();
    }

    // ✅ return DTOs, not entities
    @GetMapping("/by-course/{courseId}")
    @Transactional(readOnly = true)
    public List<ResultResponse> byCourse(@PathVariable Long courseId) {
        return resultService.listByCourse(courseId)
                .stream().map(this::mapSafe).toList();
    }

    // Defensive mapper that dereferences lazy relations while txn is open
    private ResultResponse mapSafe(Result r) {
        var e = r.getEnrollment();
        var s = (e != null) ? e.getStudent() : null;
        var c = (e != null) ? e.getCourse()  : null;

        Long enrollmentId   = (e != null) ? e.getId()      : null;
        Long studentId      = (s != null) ? s.getId()      : null;
        String studentName  = (s != null) ? s.getUsername(): null;
        Long courseId       = (c != null) ? c.getId()      : null;
        String courseCode   = (c != null) ? c.getCode()    : null;
        String courseTitle  = (c != null) ? c.getTitle()   : null;

        return new ResultResponse(
                r.getId(),
                enrollmentId,
                studentId,
                studentName,
                courseId,
                courseCode,
                courseTitle,
                (r.getMarks() != null ? r.getMarks().doubleValue() : null),
                r.getGrade()
        );
    }
}
