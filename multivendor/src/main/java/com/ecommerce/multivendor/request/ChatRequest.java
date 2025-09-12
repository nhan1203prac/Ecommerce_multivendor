package com.ecommerce.multivendor.request;

import lombok.Data;

@Data
public class ChatRequest {
    private String q;
    private Long productId;
}
