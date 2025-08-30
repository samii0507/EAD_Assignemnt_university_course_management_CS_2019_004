// src/main/java/com/ucms/ucms/service/ResultService.java
package com.ucms.ucms.service;

import java.util.List;

import com.ucms.ucms.model.Result;

public interface ResultService {
    Result upsertForEnrollment(Long enrollmentId, Integer marks, String grade);
    List<Result> listByStudent(Long studentId);
    List<Result> listByCourse(Long courseId);
}
