package com.ecommerce.multivendor.exception;

public class SellerException extends Exception {
    private String message;
    public SellerException(String message) {
        super(message);
    }
}
