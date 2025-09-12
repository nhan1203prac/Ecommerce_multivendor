package com.ecommerce.multivendor.repository;

import com.ecommerce.multivendor.domain.OrderStatus;
import com.ecommerce.multivendor.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserId(Long userId);
    List<Order> findBySellerId(Long sellerId);

    int countByUserId(Long userId);

    // Đếm đơn hàng theo trạng thái
    int countByUserIdAndOrderStatus(Long userId, OrderStatus status);

    // Tìm đơn hàng theo mã và user
    Optional<Order> findByIdAndUserId(Long orderId, Long userId);
    Optional<Order> findTopByUserIdOrderByOrderStatus(Long userId);

}
