package com.dev.order_service.initializer;

import com.dev.order_service.entity.UserOrder;
import com.dev.order_service.repo.OrderRepository;
import lombok.AllArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final OrderRepository orderRepository;

    @Override
    public void run(String... args) throws Exception {
        orderRepository.save(UserOrder.builder()
                        .userId(1l)
                        .total(5.0)
                .build());

        orderRepository.save(UserOrder.builder()
                .userId(1l)
                .total(5.0)
                .build());

        orderRepository.save(UserOrder.builder()
                .userId(2L)
                .total(5.0)
                .build());
        orderRepository.save(UserOrder.builder()
                .userId(2l)
                .total(5.0)
                .build());
    }
}
