package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.domain.USER_ROLE;
import com.ecommerce.multivendor.request.SigninRequest;
import com.ecommerce.multivendor.request.SignupRequest;
import com.ecommerce.multivendor.response.AuthResponse;

public interface AuthService {
    String createUser(SignupRequest signupRequest);
    void sendEmailOtp(String email, USER_ROLE role) throws Exception;
    AuthResponse login (SigninRequest signinRequest) throws Exception;
}
