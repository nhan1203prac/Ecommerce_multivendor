package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.config.JwtProvider;
import com.ecommerce.multivendor.domain.AccountStatus;
import com.ecommerce.multivendor.exception.SellerException;
import com.ecommerce.multivendor.model.Seller;
import com.ecommerce.multivendor.model.SellerReport;
import com.ecommerce.multivendor.model.VerificationCode;
import com.ecommerce.multivendor.repository.SellerRepository;
import com.ecommerce.multivendor.repository.VerificationCodeRepository;
import com.ecommerce.multivendor.request.SigninRequest;
import com.ecommerce.multivendor.request.SignupRequest;
import com.ecommerce.multivendor.response.ApiResponse;
import com.ecommerce.multivendor.response.AuthResponse;
import com.ecommerce.multivendor.service.AuthService;
import com.ecommerce.multivendor.service.EmailService;
import com.ecommerce.multivendor.service.SellerReportService;
import com.ecommerce.multivendor.service.SellerService;
import com.ecommerce.multivendor.untils.OtpUltill;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/sellers")
public class SellerController {
    SellerRepository sellerRepository;
    SellerService sellerService;
    VerificationCodeRepository verificationCodeRepository;
    AuthService authService;
    EmailService emailService;
    SellerReportService sellerReportService;
//    @PostMapping("/sent/login-otp")
//    public ResponseEntity<ApiResponse> sentOtpHander(@RequestBody VerificationCode request) throws Exception {
//        authService.sendEmailOtp(request.getEmail());
//        ApiResponse response = new ApiResponse();
//        response.setMessage("verification code sent");
//        return ResponseEntity.status(HttpStatus.OK).body(response);
//    }
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> loginSeller(@RequestBody SigninRequest verificationCode) throws Exception{
        String otp = verificationCode.getOtp();
        String email = verificationCode.getEmail();

//        VerificationCode existed = verificationCodeRepository.findByEmail(email);
//        if(existed == null || !otp.equals(existed.getOtp())){
//            throw new Exception("wrong otp");
//        }
        verificationCode.setEmail("seller_"+email);
        AuthResponse authResponse = authService.login(verificationCode);
        return ResponseEntity.ok(authResponse);
    }
//    verify email
    @PatchMapping("/verify/{otp}")
    public ResponseEntity<Seller> verifySellerEmail(@PathVariable("otp") String otp) throws Exception{
        VerificationCode verificationCode = verificationCodeRepository.findByOtp(otp);
        if(verificationCode == null || !verificationCode.getOtp().equals(otp)){
            throw new Exception("Wrong otp");

        }
        Seller seller = sellerService.verifyEmail(verificationCode.getEmail(),otp);
        return ResponseEntity.ok(seller);
    }

    @PostMapping
    public ResponseEntity<Seller> createSeller(@RequestBody Seller seller) throws Exception{
        Seller savedSeller = sellerService.createSeller(seller);

        String otp = OtpUltill.generateOtp();
        VerificationCode newVerificationCode = new VerificationCode();
        newVerificationCode.setEmail(savedSeller.getEmail());
        newVerificationCode.setOtp(otp);
        String subject = "Ecommerce multivendor";
        String text = "Vefify your account using this link: ";
        String frontend_url = "http://localhost:3000/verify-seller/";
        emailService.sendEmail(seller.getEmail(),newVerificationCode.getOtp(),subject,text+frontend_url);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedSeller);

    }
    @GetMapping("/{id}")
    public ResponseEntity<Seller> getSellerById(@PathVariable("id") Long id) throws SellerException {
        Seller seller = sellerService.getSellerById(id);
        return ResponseEntity.ok(seller);
    }

    @GetMapping("/profile")
    public ResponseEntity<Seller> getSellerProfile(@RequestHeader("Authorization") String jwt) throws Exception{

        Seller seller = sellerService.getSellerProfile(jwt);
        return ResponseEntity.ok(seller);
    }
    @GetMapping("/report")
    public ResponseEntity<SellerReport> getSellerReport(@RequestHeader("Authorization") String jwt) throws Exception{
//        String email = JwtProvider.getEmailFromJwt(jwt);
        Seller seller = sellerService.getSellerProfile(jwt);
        SellerReport report = sellerReportService.getSellerReport(seller);
        return ResponseEntity.ok(report);
    }

    @GetMapping
    public ResponseEntity<List<Seller>> getAllSeller(@RequestParam(value = "status",required = false) AccountStatus status) throws Exception{

        List<Seller> sellers = sellerService.getAllSellers(status);
        return ResponseEntity.ok(sellers);
    }

    @PatchMapping
    public ResponseEntity<Seller> updateSeller(@RequestHeader("Authorization") String token,
                                                     @RequestBody Seller seller) throws Exception{

        Seller profile = sellerService.getSellerProfile(token);
        Seller updateSeller = sellerService.updateSeller(profile.getId(), seller);
        return ResponseEntity.ok(updateSeller);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSeller(@PathVariable("id") Long id) throws Exception{
        sellerService.deleteSeller(id);
        return ResponseEntity.noContent().build();
    }
}
