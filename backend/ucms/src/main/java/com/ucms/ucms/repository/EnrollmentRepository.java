package com.ucms.ucms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.ucms.ucms.model.Course;
import com.ucms.ucms.model.Enrollment;
import com.ucms.ucms.model.User;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    List<Enrollment> findByStudent(User student);
    List<Enrollment> findByCourse(Course course);
    Optional<Enrollment> findByStudentAndCourse(User student, Course course);

    // for admin dashboard: list all students enrolled in a course (fetch join avoids N+1)
    @Query("select e from Enrollment e " +
           "join fetch e.student s " +
           "where e.course.id = :courseId")
    List<Enrollment> findWithStudentsByCourseId(Long courseId);
}
