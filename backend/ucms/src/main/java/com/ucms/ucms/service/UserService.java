package com.ucms.ucms.service;

import java.util.List;
import java.util.Optional;

import com.ucms.ucms.model.User;

public interface UserService {
    User register(String email, String username, String password, boolean adminPrivilege);
    Optional<User> findByEmail(String email);
    User getById(Long id);
    List<User> listAll();
}
