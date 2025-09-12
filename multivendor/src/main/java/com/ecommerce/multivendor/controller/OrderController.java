package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.domain.PaymentMethod;
import com.ecommerce.multivendor.model.*;
import com.ecommerce.multivendor.repository.OrderItemRepository;
import com.ecommerce.multivendor.response.PaymentLinkResponse;
import com.ecommerce.multivendor.service.*;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/api/orders")
public class OrderController {

    UserService userService;
    OrderService orderService;
    CartService cartService;
    SellerService sellerService;
    OrderItemRepository orderItemRepository;
    SellerReportService sellerReportService;
    PaymentService paymentService;
    @PostMapping
    public ResponseEntity<PaymentLinkResponse> createOrder(@RequestBody Address shippingAddress,
                                             @RequestParam("paymentMethod") String paymentMethod,
                                             @RequestHeader("Authorization") String jwt) throws Exception{
        User user = userService.findUserByJwtToken(jwt);
        Cart cart = cartService.findUserCart(user);
        Set<Order> orders = orderService.createOrder(user,shippingAddress,cart);

        PaymentOrder paymentOrder = paymentService.createPaymentOrder(user,orders,paymentMethod);

        PaymentLinkResponse res = new PaymentLinkResponse();
        if(paymentOrder.getPaymentMethod() == PaymentMethod.STRIPE){
            String paymentUrl = paymentService.createStripePaymentLink(user,
                    paymentOrder.getAmount(),
                    paymentOrder.getId());
            res.setPayment_link_url(paymentUrl);
        }else{
//            RAZOPAY use stripe demo
            String paymentUrl = paymentService.createStripePaymentLink(user,
                    paymentOrder.getAmount(),
                    paymentOrder.getId());
            res.setPayment_link_url(paymentUrl);
        }

        return ResponseEntity.ok(res);
    }

    @GetMapping("/user")
    public ResponseEntity<List<Order>> usersOrderHistory(@RequestHeader("Authorization") String jwt)
            throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        List<Order> orders = orderService.userOrderHistory(user.getId());
        return ResponseEntity.ok(orders);
    }
    @GetMapping("/{orderId}")
    public ResponseEntity<Order> getOrderById(@RequestHeader("Authorization") String jwt ,@PathVariable("orderId") Long orderId) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        return ResponseEntity.ok(orderService.findOrderById(orderId));
    }
    @GetMapping("/item/{orderItemId}")
    public ResponseEntity<OrderItem> getOrderItemById(@RequestHeader("Authorization") String jwt , @PathVariable("orderItemId") Long orderItemId) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        return ResponseEntity.ok(orderService.findByOrderId(orderItemId));
    }

    @PutMapping("/{orderId}/cancel")
    public ResponseEntity<OrderItem> cancelOrder(@PathVariable("orderId") Long orderId,@RequestHeader("Authorization") String jwt ) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        Order order = orderService.cancelOrder(orderId,user);
        Seller seller = sellerService.getSellerById(order.getSellerId());
//        SellerReport report = seller
        return ResponseEntity.ok(orderService.findByOrderId(orderId));
    }

}
