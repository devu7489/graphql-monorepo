package com.dev.order_service.controller;

import com.dev.order_service.entity.UserOrder;
import com.dev.order_service.repo.OrderRepository;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@AllArgsConstructor
public class OrderController {
    private final OrderRepository orderRepository;

    @GetMapping("/{id}")
    public UserOrder getUser(@PathVariable Long id){
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Address Not Found"));
    }

    @GetMapping("/user/{userId}")
    public List<UserOrder> getOrdersByUserId(@PathVariable Long userId){
        return orderRepository.findByUserId(userId);
    }
}
