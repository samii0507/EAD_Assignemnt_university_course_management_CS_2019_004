package com.ucms.ucms.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ucms.ucms.exception.NotFoundException;
import com.ucms.ucms.model.Instructor;
import com.ucms.ucms.repository.InstructorRepository;
import com.ucms.ucms.service.InstructorService;

import lombok.RequiredArgsConstructor;

@Service @RequiredArgsConstructor
@Transactional
public class InstructorServiceImpl implements InstructorService {

    private final InstructorRepository instructorRepository;

    @Override
    public Instructor create(Instructor instructor) {
        return instructorRepository.save(instructor);
    }

    @Override
    public Instructor update(Long id, Instructor update) {
        Instructor existing = getById(id);
        existing.setName(update.getName());
        existing.setEmail(update.getEmail());
        existing.setPhone(update.getPhone());
        return instructorRepository.save(existing);
    }

    @Override
    public void delete(Long id) {
        instructorRepository.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public Instructor getById(Long id) {
        return instructorRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Instructor not found: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<Instructor> listAll() {
        return instructorRepository.findAll();
    }
}
