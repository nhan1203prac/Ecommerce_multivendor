package com.ecommerce.multivendor.model;

import com.ecommerce.multivendor.domain.PaymentMethod;
import com.ecommerce.multivendor.domain.PaymentOrderStatus;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.util.HashSet;
import java.util.Set;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name="PaymentOrder")
@EqualsAndHashCode
@FieldDefaults(level = AccessLevel.PRIVATE)
public class PaymentOrder {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    Long id;
    Long amount;
    PaymentOrderStatus status = PaymentOrderStatus.PENDING;
    PaymentMethod paymentMethod;
    String paymentLinkId;
    @ManyToOne
    User user;
    @OneToMany
    Set<Order> orders = new HashSet<>();
}
