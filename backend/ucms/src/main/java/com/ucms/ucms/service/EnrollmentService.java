package com.ucms.ucms.service;

import java.util.List;

import com.ucms.ucms.model.Enrollment;

public interface EnrollmentService {
    Enrollment enroll(Long studentId, Long courseId);
    void drop(Long studentId, Long courseId);
    List<Enrollment> listByStudent(Long studentId);
    List<Enrollment> listByCourse(Long courseId);
}
