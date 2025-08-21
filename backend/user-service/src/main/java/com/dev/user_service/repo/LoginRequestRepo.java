package com.dev.user_service.repo;

import com.dev.user_service.entity.LoginRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface LoginRequestRepo extends JpaRepository<LoginRequest, Long> {
    Optional<LoginRequest> findByUserName(String username);
}
