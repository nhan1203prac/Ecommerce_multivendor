package com.ecommerce.multivendor.repository;

import com.ecommerce.multivendor.model.Wishlish;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WatchlistRepository extends JpaRepository<Wishlish,Long> {
    Wishlish findByUserId(Long userId);
}
