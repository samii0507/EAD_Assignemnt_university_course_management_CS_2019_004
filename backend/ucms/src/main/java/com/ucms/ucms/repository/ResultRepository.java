// src/main/java/com/ucms/ucms/repository/ResultRepository.java
package com.ucms.ucms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ucms.ucms.model.Result;

public interface ResultRepository extends JpaRepository<Result, Long> {
    Optional<Result> findByEnrollment_Id(Long enrollmentId);
    List<Result> findByEnrollment_Student_Id(Long studentId);
    List<Result> findByEnrollment_Course_Id(Long courseId);
}
