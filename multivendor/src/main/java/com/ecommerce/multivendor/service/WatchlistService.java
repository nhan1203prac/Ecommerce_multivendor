package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.model.Wishlish;

public interface WatchlistService {
    Wishlish createWishList(User user);
    Wishlish getWishListByUserId(User user);
    Wishlish addProductToWishlist(User user, Product product);

}
