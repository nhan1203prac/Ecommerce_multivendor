package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.domain.OrderStatus;
import com.ecommerce.multivendor.model.*;
import com.ecommerce.multivendor.response.ApiResponse;

import java.util.List;
import java.util.Set;

public interface OrderService {
    Set<Order> createOrder(User user, Address shippingAddress, Cart cart);
    Order findOrderById(Long id) throws Exception;
    List<Order> userOrderHistory(Long userId);
    List<Order> sellerOrders(Long sellerId);
    Order updateOrderStatus(Long id, OrderStatus status) throws Exception;
    Order cancelOrder(Long id,User user) throws Exception;
    OrderItem findByOrderId(Long id) throws Exception;
    void deleteOrderById(Long id) throws Exception;
}
