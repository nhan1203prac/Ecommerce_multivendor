package com.ecommerce.multivendor.model;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "Coupon")
@FieldDefaults(level = AccessLevel.PRIVATE)
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class Coupon {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    Long id;
    String code;
    double discountPercentage;
    LocalDate validityStartDate;
    LocalDate validityEndDate;
    double minimumOrderValue;
    boolean isActive = true;
    @ManyToMany(mappedBy = "usedCoupons")
    Set<User> useByUser = new HashSet<>();
}
