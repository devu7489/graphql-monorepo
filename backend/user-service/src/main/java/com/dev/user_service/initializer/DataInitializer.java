package com.dev.user_service.initializer;

import com.dev.user_service.entity.User;
import com.dev.user_service.repo.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        userRepository.save(User.builder()
                        .email("dev@test.com")
                        .name("Devendra")
                .build());

        userRepository.save(User.builder()
                .email("deep@test.com")
                .name("Deepika")
                .build());

        userRepository.save(User.builder()
                .email("anil@test.com")
                .name("Anil")
                .build());
    }
}
