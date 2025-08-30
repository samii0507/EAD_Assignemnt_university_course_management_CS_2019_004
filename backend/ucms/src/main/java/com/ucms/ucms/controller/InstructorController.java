package com.ucms.ucms.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ucms.ucms.dto.InstructorDtos.*;
import com.ucms.ucms.dto.InstructorDtos.CreateOrUpdateInstructorRequest;
import com.ucms.ucms.dto.InstructorDtos.InstructorResponse;
import com.ucms.ucms.model.Instructor;
import com.ucms.ucms.service.InstructorService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/instructors")
@RequiredArgsConstructor
@CrossOrigin
public class InstructorController {

    private final InstructorService instructorService;

    @PostMapping
    public InstructorResponse create(@RequestBody @Valid CreateOrUpdateInstructorRequest req) {
        Instructor i = new Instructor(null, req.name(), req.email(), req.phone());
        i = instructorService.create(i);
        return new InstructorResponse(i.getId(), i.getName(), i.getEmail(), i.getPhone());
    }

    @PutMapping("/{id}")
    public InstructorResponse update(@PathVariable Long id, @RequestBody @Valid CreateOrUpdateInstructorRequest req) {
        Instructor i = new Instructor(id, req.name(), req.email(), req.phone());
        i = instructorService.update(id, i);
        return new InstructorResponse(i.getId(), i.getName(), i.getEmail(), i.getPhone());
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        instructorService.delete(id);
    }

    @GetMapping("/{id}")
    public InstructorResponse get(@PathVariable Long id) {
        Instructor i = instructorService.getById(id);
        return new InstructorResponse(i.getId(), i.getName(), i.getEmail(), i.getPhone());
    }

    @GetMapping
    public List<Instructor> list() {
        return instructorService.listAll();
    }
}
