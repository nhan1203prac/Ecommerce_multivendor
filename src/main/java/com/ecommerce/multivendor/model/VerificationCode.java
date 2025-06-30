package com.ecommerce.multivendor.model;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name="VerificationCode")
@EqualsAndHashCode
@FieldDefaults(level = AccessLevel.PRIVATE)
public class VerificationCode {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    Long id;
    String otp;
    String email;
    @OneToOne
    User user;
    @OneToOne
    Seller seller;

}
