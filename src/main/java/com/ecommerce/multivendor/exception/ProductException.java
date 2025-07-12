package com.ecommerce.multivendor.exception;

public class ProductException extends Exception {
    private String message;
    public ProductException(String message) {
        super(message);
    }
}
