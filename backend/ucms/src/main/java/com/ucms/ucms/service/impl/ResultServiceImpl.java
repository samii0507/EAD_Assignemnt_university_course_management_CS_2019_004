// src/main/java/com/ucms/ucms/service/impl/ResultServiceImpl.java
package com.ucms.ucms.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ucms.ucms.exception.NotFoundException;
import com.ucms.ucms.model.Enrollment;
import com.ucms.ucms.model.Result;
import com.ucms.ucms.repository.EnrollmentRepository;
import com.ucms.ucms.repository.ResultRepository;
import com.ucms.ucms.service.ResultService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class ResultServiceImpl implements ResultService {

    private final ResultRepository resultRepository;
    private final EnrollmentRepository enrollmentRepository;

    @Override
    public Result upsertForEnrollment(Long enrollmentId, Integer marks, String grade) {
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new NotFoundException("Enrollment not found: " + enrollmentId));

        Result r = resultRepository.findByEnrollment_Id(enrollmentId)
                .orElseGet(() -> {
                    Result nr = new Result();
                    nr.setEnrollment(enrollment);
                    return nr;
                });

        // IMPORTANT: actually copy the incoming values
        r.setMarks(marks);
        r.setGrade(grade);

        return resultRepository.save(r);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Result> listByStudent(Long studentId) {
        return resultRepository.findByEnrollment_Student_Id(studentId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Result> listByCourse(Long courseId) {
        return resultRepository.findByEnrollment_Course_Id(courseId);
    }
}
