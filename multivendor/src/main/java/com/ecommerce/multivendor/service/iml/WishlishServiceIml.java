package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.model.Wishlish;
import com.ecommerce.multivendor.repository.WatchlistRepository;
import com.ecommerce.multivendor.service.WatchlistService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
public class WishlishServiceIml implements WatchlistService {

    WatchlistRepository watchlistRepository;

    @Override
    public Wishlish createWishList(User user) {
        Wishlish wishlist = new Wishlish();
        wishlist.setUser(user);

        return watchlistRepository.save(wishlist);
    }

    @Override
    public Wishlish getWishListByUserId(User user) {
        Wishlish wishlist = watchlistRepository.findByUserId(user.getId());
        if(wishlist == null){
            wishlist = createWishList(user);
        }
        return wishlist;
    }

    @Override
    public Wishlish addProductToWishlist(User user, Product product) {
        Wishlish wishlist = getWishListByUserId(user);
        if(wishlist.getProducts().contains(product)){
            wishlist.getProducts().remove(product);
        }else{
            wishlist.getProducts().add(product);
        }
        return watchlistRepository.save(wishlist);
    }
}
