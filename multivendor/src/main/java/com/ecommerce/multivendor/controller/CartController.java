package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.model.Cart;
import com.ecommerce.multivendor.model.CartItem;
import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.request.AddItemRequest;
import com.ecommerce.multivendor.response.ApiResponse;
import com.ecommerce.multivendor.service.CartItemService;
import com.ecommerce.multivendor.service.CartService;
import com.ecommerce.multivendor.service.ProductService;
import com.ecommerce.multivendor.service.UserService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@Slf4j
@RequestMapping("/api/cart")
public class CartController {
    CartItemService cartItemService;
    CartService cartService;
    UserService userService;
    ProductService productService;
    @GetMapping
    public ResponseEntity<Cart> findUserCartHandle(@RequestHeader("Authorization") String token) throws Exception {
        User user = userService.findUserByJwtToken(token);
        Cart cart = cartService.findUserCart(user);
        log.info("cart: {}", cart.getUser().getEmail());
        return ResponseEntity.ok(cart);
    }

    @PutMapping("/add")
    public ResponseEntity<CartItem> addCart(@RequestBody AddItemRequest req, @RequestHeader("Authorization") String token) throws Exception {
        User user = userService.findUserByJwtToken(token);
        Product product = productService.findProductById(req.getProductId());
        CartItem item = cartService.addCartItem(user,product,req.getSize(),req.getQuantity());
        ApiResponse res = new ApiResponse("Item add to cart successfully");
        return new ResponseEntity<>(item, HttpStatus.OK);
    }

    @DeleteMapping("item/{cartItemId}")
    public ResponseEntity<ApiResponse> deleteCartItem(@PathVariable("cartItemId") Long cartItemId, @RequestHeader("Authorization") String token) throws Exception {
        User user = userService.findUserByJwtToken(token);
        cartItemService.removeCartItem(user.getId(),cartItemId);
        ApiResponse res = new ApiResponse("Item remove from cart");
        return new ResponseEntity<>(res, HttpStatus.ACCEPTED);
    }

    @PutMapping("item/{cartItemId}")
    public ResponseEntity<CartItem> updateCartItemHandle(@PathVariable("cartItemId") Long cartItemId,@RequestBody CartItem cartItem, @RequestHeader("Authorization") String token) throws Exception {
        User user = userService.findUserByJwtToken(token);
        CartItem updatedCartItem = null;
        if(cartItem.getQuantity()>0){
            updatedCartItem = cartItemService.updateCartItem(user.getId(),cartItemId,cartItem);
        }
        return new ResponseEntity<>(updatedCartItem,HttpStatus.ACCEPTED);

    }
}
