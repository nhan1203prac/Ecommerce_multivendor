package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.config.JwtProvider;
import com.ecommerce.multivendor.domain.USER_ROLE;
import com.ecommerce.multivendor.model.Cart;
import com.ecommerce.multivendor.model.Seller;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.model.VerificationCode;
import com.ecommerce.multivendor.repository.CartRepository;
import com.ecommerce.multivendor.repository.SellerRepository;
import com.ecommerce.multivendor.repository.UserRepository;
import com.ecommerce.multivendor.repository.VerificationCodeRepository;
import com.ecommerce.multivendor.request.SigninRequest;
import com.ecommerce.multivendor.request.SignupRequest;
import com.ecommerce.multivendor.response.AuthResponse;
import com.ecommerce.multivendor.service.AuthService;
import com.ecommerce.multivendor.service.CustomUserDetail;
import com.ecommerce.multivendor.service.EmailService;
import com.ecommerce.multivendor.untils.OtpUltill;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@Slf4j
public class AuthServiceIml implements AuthService {
    CustomUserDetail customUserDetail;
    UserRepository userRepository;
    PasswordEncoder passwordEncoder;
    CartRepository cartRepository;
    VerificationCodeRepository verificationCodeRepository;
    EmailService emailService;
    private final SellerRepository sellerRepository;

    @Override
    public String createUser(SignupRequest signupRequest) {
        User user = userRepository.findByEmail(signupRequest.getEmail());
        if(user == null){
            User createdUser = new User();
            createdUser.setEmail(signupRequest.getEmail());
            createdUser.setFullName(signupRequest.getFullName());
            createdUser.setRole(USER_ROLE.ROLE_CUSTOMER);
            createdUser.setMobile("1796729172");
            createdUser.setPassword(passwordEncoder.encode(signupRequest.getOtp()));

            user = userRepository.save(createdUser);

            Cart cart = new Cart();
            cart.setUser(user);
            cartRepository.save(cart);
        }
        List<GrantedAuthority> authorities = new ArrayList<>();
        authorities.add(new SimpleGrantedAuthority(USER_ROLE.ROLE_CUSTOMER.toString()));
        Authentication authentication = new UsernamePasswordAuthenticationToken(user.getEmail(), null, authorities);
        SecurityContextHolder.getContext().setAuthentication(authentication);
        return JwtProvider.generateToken(authentication);
    }

    @Override
    public void sendEmailOtp(String email,USER_ROLE role) throws Exception {
        String loginPrefix = "signin_";
        if(email.startsWith(loginPrefix)){
            email = email.substring(loginPrefix.length());
            if(role.equals(USER_ROLE.ROLE_SELLER)){
                Seller seller = sellerRepository.findByEmail(email);
                if(seller == null){
                    throw new Exception("Seller not existed");
                }
            }else{

                User user = userRepository.findByEmail(email);
                if(user == null){
                    throw new Exception("User not existed");
                }
            }
        }
//        User user = userRepository.findByEmail(email);
//        if(user == null){
//            throw new Exception("User not existed");
//        }
        VerificationCode verificationCode = verificationCodeRepository.findByEmail(email);
        if(verificationCode != null){
            verificationCodeRepository.delete(verificationCode);
        }
        String otp = OtpUltill.generateOtp();
        VerificationCode newVerificationCode = new VerificationCode();
        newVerificationCode.setEmail(email);
        newVerificationCode.setOtp(otp);
        verificationCodeRepository.save(newVerificationCode);
        String subject = "Encommerce multivendor";
        String text = "Your login verifycation otp: ";

        emailService.sendEmail(email,otp,subject,text);
    }

    private Authentication authentication(String email,String password) {
        UserDetails userDetails = customUserDetail.loadUserByUsername(email);
        if(email.startsWith("seller_")){
            email = email.substring("seller_".length());
        }
        if(userDetails == null){
            throw new BadCredentialsException("Invalid email");
        }
        VerificationCode verificationCode = verificationCodeRepository.findByEmail(email);
        if(verificationCode == null ||
                !verificationCode.getOtp().equals(password)){
            throw new BadCredentialsException(("wrong otp"));
        }
        return new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
    }
    @Override
    public AuthResponse login(SigninRequest signinRequest) throws Exception {
        log.info("signinRequest={}", signinRequest);
        Authentication authentication = authentication(signinRequest.getEmail(),signinRequest.getOtp());
        SecurityContextHolder.getContext().setAuthentication(authentication);
        String token = JwtProvider.generateToken(authentication);
        AuthResponse authResponse = new AuthResponse();
        authResponse.setJwt(token);
        authResponse.setMessage("Successfully logged in");

        Collection<? extends GrantedAuthority> authorities = authentication.getAuthorities();
        String role = authorities.isEmpty()?null:authorities.iterator().next().getAuthority();
        authResponse.setRole(USER_ROLE.valueOf(role));
        return authResponse;
    }
}
