package com.ucms.ucms.service;

import java.util.List;

import com.ucms.ucms.model.Course;

public interface CourseService {
    Course create(Course course);
    Course update(Long id, Course update);
    void delete(Long id);
    Course getById(Long id);
    List<Course> listAll();
    List<Course> search(String q);
}
