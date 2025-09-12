package com.ecommerce.multivendor.repository;

import com.ecommerce.multivendor.model.Address;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AddressRepository extends JpaRepository<Address, Long> {
}
