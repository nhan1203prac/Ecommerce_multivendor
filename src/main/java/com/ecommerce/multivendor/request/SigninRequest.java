package com.ecommerce.multivendor.request;

import lombok.Data;

@Data
public class SigninRequest {
    private String email;
    private String otp;
}
