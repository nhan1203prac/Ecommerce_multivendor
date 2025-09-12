package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.domain.USER_ROLE;
import com.ecommerce.multivendor.model.Seller;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.repository.SellerRepository;
import com.ecommerce.multivendor.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Slf4j
@Service
public class CustomUserDetail implements UserDetailsService {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private SellerRepository sellerRepository;
    private final String SELLER_FREFIX = "seller_";
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        if(username.startsWith(SELLER_FREFIX)){
            String acctuallyUsername = username.substring(SELLER_FREFIX.length());
            Seller seller = sellerRepository.findByEmail(acctuallyUsername);
            if(seller != null){
                return buildUserDetails(seller.getEmail(),seller.getPassword(),seller.getRole());
            }
        }else{
            User user = userRepository.findByEmail(username);
            log.info("user={}", username);
            if(user != null){
                return buildUserDetails(user.getEmail(),user.getPassword(),user.getRole());
            }
        }
        throw new UsernameNotFoundException("User or seller not found with email -"+username);
    }

    private UserDetails buildUserDetails(String email, String password, USER_ROLE role) {
        if(role ==null){
            role = USER_ROLE.ROLE_CUSTOMER;
        }
        List<GrantedAuthority> grantedAuthorities = new ArrayList<>();
        grantedAuthorities.add(new SimpleGrantedAuthority(role.toString()));
        return new org.springframework.security.core.userdetails.User(
                email,
                password,
                grantedAuthorities
        );
    }
}
