package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.model.Wishlish;
import com.ecommerce.multivendor.service.ProductService;
import com.ecommerce.multivendor.service.UserService;
import com.ecommerce.multivendor.service.WatchlistService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/api/wishlish")
public class WishlishController {
    WatchlistService watchlistService;
    UserService userService;
    ProductService productService;
    @GetMapping
    public ResponseEntity<Wishlish> getWishListByUserId(
            @RequestHeader("Authorization") String token) throws Exception {
        User user = userService.findUserByJwtToken(token);
        Wishlish wishlish = watchlistService.getWishListByUserId(user);
        return ResponseEntity.ok(wishlish);
    }
    @PostMapping("/add-product/{productId}")
    public ResponseEntity<Wishlish> addProductToWishlist(@PathVariable("productId") Long productId,
            @RequestHeader("Authorization") String token) throws Exception {
        User user = userService.findUserByJwtToken(token);
        Product product = productService.findProductById(productId);
        Wishlish wishlish = watchlistService.addProductToWishlist(user, product);
        
        return ResponseEntity.ok(wishlish);
    }
}
