package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.config.JwtProvider;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.repository.UserRepository;
import com.ecommerce.multivendor.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserServiceIml implements UserService {
    @Autowired
    private UserRepository userRepository;
    @Override
    public User findUserByJwtToken(String token)  {
        String email = JwtProvider.getEmailFromJwt(token);
        User user = userRepository.findByEmail(email);

        return user;
    }

    @Override
    public User findUserByEmail(String email) throws Exception {
        User user = userRepository.findByEmail(email);
        if(user == null){
            throw new Exception("User not found with email "+email);
        }
        return user;
    }
}
