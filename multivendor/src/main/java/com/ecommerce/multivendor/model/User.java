package com.ecommerce.multivendor.model;

import com.ecommerce.multivendor.domain.USER_ROLE;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Table(name = "User")
@FieldDefaults(level = AccessLevel.PRIVATE)
@Builder
@EqualsAndHashCode
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    Long id;
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    String password;
    String email;
    String fullName;
    String mobile;
    USER_ROLE role = USER_ROLE.ROLE_CUSTOMER;
    @OneToMany
    Set<Address> addresses = new HashSet<>();
    @ManyToMany()
    @JsonIgnore
    Set<Coupon> usedCoupons = new HashSet<>();
}
