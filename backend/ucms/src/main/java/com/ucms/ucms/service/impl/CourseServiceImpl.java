package com.ucms.ucms.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ucms.ucms.exception.NotFoundException;
import com.ucms.ucms.model.Course;
import com.ucms.ucms.repository.CourseRepository;
import com.ucms.ucms.service.CourseService;

import lombok.RequiredArgsConstructor;

@Service @RequiredArgsConstructor
@Transactional
public class CourseServiceImpl implements CourseService {

    private final CourseRepository courseRepository;

    @Override
    public Course create(Course course) {
        return courseRepository.save(course);
    }

    @Override
    public Course update(Long id, Course update) {
        Course existing = getById(id);
        existing.setCode(update.getCode());
        existing.setTitle(update.getTitle());
        existing.setDescription(update.getDescription());
        existing.setCredits(update.getCredits());
        existing.setInstructor(update.getInstructor());
        return courseRepository.save(existing);
    }

    @Override
    public void delete(Long id) {
        courseRepository.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public Course getById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Course not found: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<Course> listAll() {
        return courseRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Course> search(String q) {
        return (q == null || q.isBlank()) ? listAll() : courseRepository.search(q);
    }
}
