package com.ecommerce.multivendor.repository;

import com.ecommerce.multivendor.model.HomeCategory;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HomeCategoryRepository extends JpaRepository<HomeCategory, Long> {
}
