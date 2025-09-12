package com.ecommerce.multivendor.repository;

import com.ecommerce.multivendor.model.Cart;
import com.ecommerce.multivendor.model.CartItem;
import com.ecommerce.multivendor.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    CartItem findByCartAndProductAndSize(Cart cartId, Product productId, String size);
}
