package com.ecommerce.multivendor.request;

import com.ecommerce.multivendor.domain.USER_ROLE;
import lombok.Data;

@Data
public class SigninOtpRequest {
    private String email;
    private String otp;
    private USER_ROLE role;
}
