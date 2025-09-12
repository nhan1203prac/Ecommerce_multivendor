package com.ecommerce.multivendor.model;

import com.ecommerce.multivendor.domain.OrderStatus;
import com.ecommerce.multivendor.domain.PaymentStatus;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "Orders")
@FieldDefaults(level = AccessLevel.PRIVATE)
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    Long id;
    String orderId;
    @ManyToOne
    User user;
    Long sellerId;
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL,orphanRemoval = true)
    List<OrderItem>orderItems = new ArrayList<>();
    @ManyToOne
    Address shippingAddress;
    @Embedded
    PaymentDetails paymentDetails = new PaymentDetails();
    double totalMrpPrice;
    double totalSellingPrice;
    Integer discount;
    OrderStatus orderStatus;
    int totalItems;
    PaymentStatus paymentStatus = PaymentStatus.PENDING;
    LocalDateTime orderDate = LocalDateTime.now();
    LocalDateTime deliveryDate = orderDate.plusDays(7);
}
