package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.domain.OrderStatus;
import com.ecommerce.multivendor.domain.PaymentStatus;
import com.ecommerce.multivendor.model.*;
import com.ecommerce.multivendor.repository.AddressRepository;
import com.ecommerce.multivendor.repository.OrderItemRepository;
import com.ecommerce.multivendor.repository.OrderRepository;
import com.ecommerce.multivendor.response.ApiResponse;
import com.ecommerce.multivendor.service.OrderService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
@RequiredArgsConstructor
public class OrderServiceIml implements OrderService {
    OrderRepository orderRepository;
    AddressRepository addressRepository;
    OrderItemRepository orderItemRepository;

    @Override
    public Set<Order> createOrder(User user, Address shippingAddress, Cart cart) {
        if (!user.getAddresses().contains(shippingAddress)) {
            user.getAddresses().add(shippingAddress);
        }
        Address address = addressRepository.save(shippingAddress);
        Map<Long, List<CartItem>> itemBySeller = cart.getCartItems().stream()
                .collect(Collectors.groupingBy(item -> item.getProduct().getSeller().getId()));
        Set<Order> orders = new HashSet<>();
        for (Map.Entry<Long, List<CartItem>> entry : itemBySeller.entrySet()) {
            Long sellerId = entry.getKey();
            List<CartItem> cartItems = entry.getValue();
            int totalOrderPrice = cartItems.stream().mapToInt(item -> item.getSellingPrice()).sum();
            int totalItem = cartItems.stream().mapToInt(item -> item.getQuantity()).sum();
            Order order = new Order();
            order.setSellerId(sellerId);
            order.setOrderStatus(OrderStatus.PENDING);
            order.setTotalItems(totalItem);
            order.setTotalSellingPrice(totalOrderPrice);
            order.setTotalMrpPrice(totalOrderPrice);
            order.setShippingAddress(address);
            order.setUser(user);
            order.getPaymentDetails().setStatus(PaymentStatus.PENDING);
            Order savedOrder = orderRepository.save(order);
            orders.add(savedOrder);

            List<OrderItem> orderItems = new ArrayList<>();
            for (CartItem item : cartItems) {
                OrderItem orderItem = new OrderItem();
                orderItem.setProduct(item.getProduct());
                orderItem.setQuantity(item.getQuantity());
                orderItem.setMrpPrice(item.getMrpPrice());
                orderItem.setSellingPrice(item.getSellingPrice());
                orderItem.setSize(item.getSize());
                orderItem.setOrder(savedOrder);
                orderItem.setUserId(item.getUserId());

                savedOrder.getOrderItems().add(orderItem);
                OrderItem savedOrderItem = orderItemRepository.save(orderItem);
                orderItems.add(savedOrderItem);
            }

        }
        return orders;
    }

    @Override
    public Order findOrderById(Long id) throws Exception {
        return orderRepository.findById(id).orElseThrow(()-> new Exception("Order not found...."));
    }

    @Override
    public List<Order> userOrderHistory(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    @Override
    public List<Order> sellerOrders(Long sellerId) {
        return orderRepository.findBySellerId(sellerId);
    }

    @Override
    public Order updateOrderStatus(Long id, OrderStatus status) throws Exception {
        Order order = findOrderById(id);
        order.setOrderStatus(status);
        return orderRepository.save(order);
    }

    @Override
    public Order cancelOrder(Long id, User user) throws Exception {
        Order order = findOrderById(id);
        if(!user.getId().equals(order.getUser().getId())) {
            throw new Exception("You don't have permission to access this order");
        }
        order.setOrderStatus(OrderStatus.CANCELLED);
        return orderRepository.save(order);
    }

    @Override
    public OrderItem findByOrderId(Long id) throws Exception {
        return orderItemRepository.findById(id).orElseThrow(()->new Exception("Order item not found"));
    }

    @Override
    @PreAuthorize("hasRole('SELLER')")
    public void deleteOrderById(Long id) throws Exception {
        Order order = findOrderById(id);
        if(!order.getOrderStatus().equals(OrderStatus.PENDING)) {
            throw new RuntimeException("Cannot delete order in current status");
        }
        orderRepository.delete(order);

    }
}







