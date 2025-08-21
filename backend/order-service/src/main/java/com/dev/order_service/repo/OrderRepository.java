package com.dev.order_service.repo;

import com.dev.order_service.entity.UserOrder;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<UserOrder, Long> {

    List<UserOrder> findByUserId(Long userId);
}
