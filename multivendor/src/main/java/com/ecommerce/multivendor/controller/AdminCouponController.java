package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.model.Cart;
import com.ecommerce.multivendor.model.Coupon;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.service.CartService;
import com.ecommerce.multivendor.service.CouponService;
import com.ecommerce.multivendor.service.UserService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/api/coupons")
public class AdminCouponController {
    CouponService couponService;
    UserService userService;
    CartService cartService;

    @PostMapping("/apply")
    public ResponseEntity<Cart> applicoupon(@RequestParam("apply") String apply,
                                            @RequestParam("code")String code,
                                            @RequestParam("orderValue") double orderValue,
                                            @RequestHeader("Authorization") String token) throws Exception {
        User user = userService.findUserByJwtToken(token);
        Cart cart;  

        if(apply.equals("true")){
            cart = couponService.appliCoupon(code, orderValue, user);
        }else{
            cart = couponService.removeCoupon(code, user);
        }
        return new ResponseEntity<>(cart, HttpStatus.OK);
    }




    @PostMapping("/admin/create")
    public ResponseEntity<Coupon> createCoupons(@RequestBody Coupon coupon) {
        Coupon createdCoupon = couponService.createCoupon(coupon);
        return new ResponseEntity<>(createdCoupon, HttpStatus.OK);
    }
    @DeleteMapping("/admin/delete/{id}")
    public ResponseEntity<?> deleteCoupon(@PathVariable("id") Long id) throws Exception {
        couponService.deleteCoupon(id);
        return ResponseEntity.ok("Coupon deleted");

    }

    @PatchMapping("/admin/status/{id}/{status}")
    public ResponseEntity<?> changeStatus(@PathVariable("id") Long id,@PathVariable("status") boolean status) throws Exception {

        return ResponseEntity.ok(couponService.changeStatus(id,status));

    }
    @GetMapping("/admin/all")
    public ResponseEntity<List<Coupon>> getAllCoupons() {
        List<Coupon> coupons = couponService.findAllCoupons();
        return ResponseEntity.ok(coupons);
    }
}
