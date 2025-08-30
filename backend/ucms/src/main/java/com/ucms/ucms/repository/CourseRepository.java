package com.ucms.ucms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.ucms.ucms.model.Course;

public interface CourseRepository extends JpaRepository<Course, Long> {
    Optional<Course> findByCode(String code);
    boolean existsByCode(String code);

    // simple search helper for All Courses page
    @Query("select c from Course c " +
           "where lower(c.code) like lower(concat('%', :q, '%')) " +
           "   or lower(c.title) like lower(concat('%', :q, '%'))")
    List<Course> search(String q);
}
