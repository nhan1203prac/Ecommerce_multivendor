package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.domain.OrderStatus;
import com.ecommerce.multivendor.exception.SellerException;
import com.ecommerce.multivendor.model.Order;
import com.ecommerce.multivendor.model.Seller;
import com.ecommerce.multivendor.response.ApiResponse;
import com.ecommerce.multivendor.service.OrderService;
import com.ecommerce.multivendor.service.SellerService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequestMapping("/api/seller/orders")
public class SellerOrderController {
    OrderService orderService;
    SellerService sellerService;


    @GetMapping
    public ResponseEntity<List<Order>> getAllOrderHandle(@RequestHeader("Authorization") String token) throws SellerException {
        Seller seller = sellerService.getSellerProfile(token);
        List<Order> orders = orderService.sellerOrders(seller.getId());
        return ResponseEntity.ok(orders);
    }
    @PatchMapping("/{orderId}/status/{orderStatus}")
    public ResponseEntity<Order> updateOrderHandle(@RequestHeader("Authorization") String token,
                                                         @PathVariable("orderId") Long orderId,
                                                         @PathVariable("orderStatus")OrderStatus orderStatus) throws Exception {
        Order order = orderService.updateOrderStatus(orderId, orderStatus);

        return ResponseEntity.accepted().body(order);

    }
    @DeleteMapping("/{orderId}/delete")
    public ResponseEntity<?> deleteOrderHandle(@RequestHeader("Authorization") String token,
                                                         @PathVariable("orderId")Long orderId) throws Exception {
        orderService.deleteOrderById(orderId);
        return ResponseEntity.ok("Order deleted");
    }

}
