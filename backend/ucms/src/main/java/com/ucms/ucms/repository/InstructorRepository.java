package com.ucms.ucms.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ucms.ucms.model.Instructor;

public interface InstructorRepository extends JpaRepository<Instructor, Long> {}
