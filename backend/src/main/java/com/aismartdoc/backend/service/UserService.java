package com.aismartdoc.backend.service;

import com.aismartdoc.backend.model.User;

public interface UserService {
    User registerUser(String username, String email, String password, String fullName);

    User getUserById(Long userId);

    User getUserByUsername(String username);

    boolean validateCredentials(String username, String password);

    void updateUser(Long userId, String email, String fullName);

    void deleteUser(Long userId);
}
