package com.ucms.ucms.service.impl;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ucms.ucms.exception.BadRequestException;
import com.ucms.ucms.exception.NotFoundException;
import com.ucms.ucms.model.User;
import com.ucms.ucms.repository.UserRepository;
import com.ucms.ucms.service.UserService;

import lombok.RequiredArgsConstructor;

@Service @RequiredArgsConstructor
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    public User register(String email, String username, String password, boolean adminPrivilege) {
        if (userRepository.existsByEmail(email)) {
            throw new BadRequestException("Email already registered");
        }
        // NOTE: We'll BCrypt-hash `password` later in the auth step.
        User user = User.builder()
                .email(email)
                .username(username)
                .password(password)
                .adminPrivilege(adminPrivilege)
                .build();
        return userRepository.save(user);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    @Override
    @Transactional(readOnly = true)
    public User getById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("User not found: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<User> listAll() {
        return userRepository.findAll();
    }
}
