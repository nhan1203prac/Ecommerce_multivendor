package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.model.Cart;
import com.ecommerce.multivendor.model.CartItem;
import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.model.User;

public interface CartService {
    public CartItem addCartItem(User user, Product product, String size,int quantity);
    public Cart findUserCart(User user);

}
