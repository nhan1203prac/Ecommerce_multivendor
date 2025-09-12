package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.model.Cart;
import com.ecommerce.multivendor.model.CartItem;
import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.repository.CartItemRepository;
import com.ecommerce.multivendor.repository.CartRepository;
import com.ecommerce.multivendor.service.CartService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class CartServiceIml implements CartService {

    CartItemRepository cartItemRepository;
    CartRepository cartRepository;


    @Override
    public CartItem addCartItem(User user, Product product, String size, int quantity) {
        Cart cart = findUserCart(user);
        CartItem cartItem = cartItemRepository.findByCartAndProductAndSize(cart,product,size);
        if (cartItem == null) {
            cartItem = new CartItem();
            cartItem.setProduct(product);
            cartItem.setSize(size);
            cartItem.setQuantity(quantity);
            cartItem.setUserId(user.getId());

            int totalPrice = quantity * product.getSellingPrice();
            cartItem.setSellingPrice(totalPrice);
            cartItem.setMrpPrice(quantity * product.getMrpPrice());
            cart.getCartItems().add(cartItem);

            cartItem.setCart(cart);
            return cartItemRepository.save(cartItem);
        }
        return cartItem;
    }

    @Override
    public Cart findUserCart(User user) {
        Cart cart = cartRepository.findByUserId(user.getId());
        int totalPrice = 0;
        int totalDiscountPrice = 0;
        int totalItem=0;

        for(CartItem item: cart.getCartItems()){
            totalPrice += item.getMrpPrice();
            totalDiscountPrice += item.getSellingPrice();
            totalItem += item.getQuantity();
        }
        cart.setTotalMrpPrice(totalPrice);
        cart.setTotalSellingPrice(totalDiscountPrice);
        cart.setTotalItem(totalItem);
        cart.setDiscount(calculateDiscountPercentage(totalPrice,totalDiscountPrice));
        return cartRepository.save(cart);
    }

    private int calculateDiscountPercentage(int totalPrice, int totalDiscountPrice) {
        if(totalPrice <=0){
            return 0;
        }
        double discount = totalPrice - totalDiscountPrice;
        double discountPercentage = (discount / totalPrice) * 100;
        return (int)discountPercentage;
    }
}
