package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.model.User;

public interface UserService {
    User findUserByJwtToken(String token) throws Exception;
    User findUserByEmail(String email) throws Exception;
}
