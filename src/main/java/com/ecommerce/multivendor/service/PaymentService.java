package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.model.Order;
import com.ecommerce.multivendor.model.PaymentOrder;
import com.ecommerce.multivendor.model.User;

import java.util.Set;

public interface PaymentService {
    PaymentOrder createPaymentOrder(User user, Set<Order> orders) throws Exception;
    PaymentOrder getPaymentOrderByOrderId(Long paymentOrderId) throws Exception;
    PaymentOrder getPaymentOrderByPaymentId(String paymentId) throws Exception;
    Boolean proceedPaymentOrder(PaymentOrder paymentOrder,String paymentId) throws Exception;
    String createStripePaymentLink(User user, Long amount,Long orderId) throws Exception;
}
