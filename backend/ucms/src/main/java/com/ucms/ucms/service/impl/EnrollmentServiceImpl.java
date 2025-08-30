package com.ucms.ucms.service.impl;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ucms.ucms.exception.BadRequestException;
import com.ucms.ucms.exception.NotFoundException;
import com.ucms.ucms.model.Course;
import com.ucms.ucms.model.Enrollment;
import com.ucms.ucms.model.User;
import com.ucms.ucms.model.enums.EnrollmentStatus;
import com.ucms.ucms.repository.CourseRepository;
import com.ucms.ucms.repository.EnrollmentRepository;
import com.ucms.ucms.repository.UserRepository;
import com.ucms.ucms.service.EnrollmentService;

import lombok.RequiredArgsConstructor;

@Service @RequiredArgsConstructor
@Transactional
public class EnrollmentServiceImpl implements EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;

    @Override
    public Enrollment enroll(Long studentId, Long courseId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new NotFoundException("Student not found: " + studentId));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new NotFoundException("Course not found: " + courseId));

        enrollmentRepository.findByStudentAndCourse(student, course)
                .ifPresent(e -> { throw new BadRequestException("Already enrolled"); });

        Enrollment enrollment = Enrollment.builder()
                .student(student)
                .course(course)
                .status(EnrollmentStatus.ENROLLED)
                .enrolledAt(LocalDateTime.now())
                .build();

        return enrollmentRepository.save(enrollment);
    }

    @Override
    public void drop(Long studentId, Long courseId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new NotFoundException("Student not found: " + studentId));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new NotFoundException("Course not found: " + courseId));

        Enrollment e = enrollmentRepository.findByStudentAndCourse(student, course)
                .orElseThrow(() -> new BadRequestException("Not enrolled in this course"));
        enrollmentRepository.delete(e);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Enrollment> listByStudent(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new NotFoundException("Student not found: " + studentId));
        return enrollmentRepository.findByStudent(student);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Enrollment> listByCourse(Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new NotFoundException("Course not found: " + courseId));
        return enrollmentRepository.findByCourse(course);
    }
}
