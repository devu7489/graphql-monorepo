package com.dev.user_service.controller;

import com.dev.user_service.entity.User;
import com.dev.user_service.repo.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
@AllArgsConstructor
public class UserController {
    private final UserRepository userRepository;

    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id){
        System.out.println("Call to user service");
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User Not Found"));
    }


}
