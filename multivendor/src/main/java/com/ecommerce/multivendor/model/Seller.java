package com.ecommerce.multivendor.model;

import com.ecommerce.multivendor.domain.AccountStatus;
import com.ecommerce.multivendor.domain.USER_ROLE;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

@Entity
@Table(name = "Seller")
@FieldDefaults(level = AccessLevel.PRIVATE)
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class Seller {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    Long id;
    String sellerName;
    String mobile;
    @Column(unique = true, nullable = false)
    String email;
    String password;

    @Embedded
    BusinessDetails businessDetails = new BusinessDetails();
    @Embedded
    BankDetails bankDetails = new BankDetails();
    @OneToOne(cascade = CascadeType.ALL)
    Address pickupAddress = new Address();
    String GSTIN;
    USER_ROLE role = USER_ROLE.ROLE_SELLER;
    boolean isEmailVerified = false;
    AccountStatus accountStatus = AccountStatus.PENDING_VERIFICATION;
}
