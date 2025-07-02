package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.config.JwtProvider;
import com.ecommerce.multivendor.domain.USER_ROLE;
import com.ecommerce.multivendor.model.VerificationCode;
import com.ecommerce.multivendor.repository.UserRepository;
import com.ecommerce.multivendor.request.SigninOtpRequest;
import com.ecommerce.multivendor.request.SigninRequest;
import com.ecommerce.multivendor.request.SignupRequest;
import com.ecommerce.multivendor.response.ApiResponse;
import com.ecommerce.multivendor.response.AuthResponse;
import com.ecommerce.multivendor.service.AuthService;
import com.ecommerce.multivendor.service.CustomUserDetail;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping("/auth")
public class AuthController {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private AuthService authService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> createUserRequest(@RequestBody SignupRequest request){
        String jwt = authService.createUser(request);
        AuthResponse response = new AuthResponse();
        response.setJwt(jwt);
        response.setRole(USER_ROLE.ROLE_CUSTOMER);
        response.setMessage("register successfully");
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/sent/login-signup-otp")
    public ResponseEntity<ApiResponse> sentOtpHander(@RequestBody SigninOtpRequest request) throws Exception {
        authService.sendEmailOtp(request.getEmail(),request.getRole());
        ApiResponse response = new ApiResponse();
        response.setMessage("verification code sent");
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

    @PostMapping("/signin")
    public ResponseEntity<AuthResponse> authenticate(@RequestBody SigninRequest request) throws Exception {
        AuthResponse authResponse = authService.login(request);
        return ResponseEntity.ok(authResponse);
    }


}
