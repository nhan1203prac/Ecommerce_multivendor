package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.model.Cart;
import com.ecommerce.multivendor.model.Coupon;
import com.ecommerce.multivendor.model.User;

import java.util.List;

public interface CouponService {
    Cart appliCoupon(String code, double orderValue, User user) throws Exception;
    Cart removeCoupon(String code,User user) throws Exception;
    Coupon findCouponById(Long id) throws Exception;
    Coupon createCoupon(Coupon coupon);
    List<Coupon> findAllCoupons();
    void deleteCoupon(Long id) throws Exception;

    Object changeStatus(Long id, boolean status) throws Exception;
}
