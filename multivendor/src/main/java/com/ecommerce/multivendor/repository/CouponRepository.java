package com.ecommerce.multivendor.repository;

import com.ecommerce.multivendor.model.Coupon;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CouponRepository extends JpaRepository<Coupon, Long> {
    Coupon findByCode(String code);

    @Modifying
    @Query(
            value = "DELETE FROM user_used_coupons WHERE use_by_user_id = :userId AND used_coupons_id = :couponId",
            nativeQuery = true
    )
    void deleteUserCoupon(@Param("userId") Long userId, @Param("couponId") Long couponId);

}