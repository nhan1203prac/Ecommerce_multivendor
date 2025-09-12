package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.model.Cart;
import com.ecommerce.multivendor.model.Coupon;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.repository.CartRepository;
import com.ecommerce.multivendor.repository.CouponRepository;
import com.ecommerce.multivendor.repository.UserRepository;
import com.ecommerce.multivendor.service.CartService;
import com.ecommerce.multivendor.service.CouponService;
import jakarta.transaction.Transactional;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.hibernate.Hibernate;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
public class CouponServiceIml implements CouponService {

    CouponRepository couponRepository;
    CartService cartService;
    CartRepository cartRepository;
    private final UserRepository userRepository;

    @Override
    public Cart appliCoupon(String code, double orderValue, User user) throws Exception {
        Coupon coupon = couponRepository.findByCode(code);
        Cart cart = cartRepository.findByUserId(user.getId());
        if(coupon == null) {
            throw new Exception("coupon not valid");
        }
        if(user.getUsedCoupons().contains(coupon)) {
            throw new Exception("coupon already used");
        }
        if(orderValue<coupon.getMinimumOrderValue()){
            throw new Exception("coupon order value is less than coupon minimum order value");
        }
        if(coupon.isActive() && LocalDate.now().isAfter(coupon.getValidityStartDate())
                && LocalDate.now().isBefore(coupon.getValidityEndDate())){
            user.getUsedCoupons().add(coupon);
            userRepository.save(user);
            double discountedPrice = (cart.getTotalSellingPrice() * coupon.getDiscountPercentage()) / 100;
            cart.setTotalSellingPrice(cart.getTotalSellingPrice() - discountedPrice);
            cart.setCouponCode(code);
            cartRepository.save(cart);
            return cart;
        }

        throw new Exception("coupon not valid");
    }

    @Override
    @Transactional
    public Cart removeCoupon(String code, User user) throws Exception {
        Coupon coupon = couponRepository.findByCode(code);
        if (coupon == null) {
            throw new Exception("coupon not found...");
        }

        Cart cart = cartRepository.findByUserId(user.getId());
        double currentPrice = cart.getTotalSellingPrice();
        double originalPrice = currentPrice / (1 - coupon.getDiscountPercentage() / 100.0);
        cart.setTotalSellingPrice(originalPrice);
        cart.setCouponCode(null);

        couponRepository.deleteUserCoupon(user.getId(), coupon.getId());
        return cartRepository.save(cart);
    }

    public Coupon changeStatus(Long id,boolean status) throws Exception {
        Coupon coupon = findCouponById(id);
        if(coupon == null) {
            throw new Exception("coupon not found...");
        }
        coupon.setActive(status);
        return couponRepository.save(coupon);
    }

    @Override
    public Coupon findCouponById(Long id) throws Exception {
        return couponRepository.findById(id).orElseThrow(() -> new Exception("coupon not found"));
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public Coupon createCoupon(Coupon coupon) {
        return couponRepository.save(coupon);
    }

    @Override
    public List<Coupon> findAllCoupons() {
        return couponRepository.findAll();
    }

    @Override
    public void deleteCoupon(Long id) throws Exception {
        findCouponById(id);
        couponRepository.deleteById(id);
    }
}
