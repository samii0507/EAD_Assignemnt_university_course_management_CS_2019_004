package com.ucms.ucms.service;

import java.util.List;

import com.ucms.ucms.model.Instructor;

public interface InstructorService {
    Instructor create(Instructor instructor);
    Instructor update(Long id, Instructor update);
    void delete(Long id);
    Instructor getById(Long id);
    List<Instructor> listAll();
}
