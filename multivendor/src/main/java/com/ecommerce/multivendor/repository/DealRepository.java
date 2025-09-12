package com.ecommerce.multivendor.repository;

import com.ecommerce.multivendor.model.Deal;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DealRepository extends JpaRepository<Deal, Long> {
}
