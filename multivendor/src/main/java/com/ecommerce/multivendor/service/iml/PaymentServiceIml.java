package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.domain.PaymentMethod;
import com.ecommerce.multivendor.domain.PaymentOrderStatus;
import com.ecommerce.multivendor.domain.PaymentStatus;
import com.ecommerce.multivendor.model.Order;
import com.ecommerce.multivendor.model.PaymentOrder;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.repository.OrderRepository;
import com.ecommerce.multivendor.repository.PaymentOrderRepository;
import com.ecommerce.multivendor.response.PaymentLinkResponse;
import com.ecommerce.multivendor.service.PaymentService;
import com.stripe.Stripe;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.experimental.NonFinal;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Set;
@Service
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
@RequiredArgsConstructor
public class PaymentServiceIml implements PaymentService {
    @Value("${stripe.api.key}")
    @NonFinal
    String stripeSecretKey;
    PaymentOrderRepository paymentOrderRepository;
    OrderRepository orderRepository;
    @Override
    public PaymentOrder createPaymentOrder(User user, Set<Order> orders,String paymentMethod) throws Exception {
        Long amount = orders.stream().mapToLong(order->(long) order.getTotalSellingPrice()).sum();
        PaymentOrder paymentOrder = new PaymentOrder();
        paymentOrder.setOrders(orders);
        paymentOrder.setUser(user);
        paymentOrder.setAmount(amount);
        PaymentMethod method = PaymentMethod.valueOf(paymentMethod.toUpperCase());
        paymentOrder.setPaymentMethod(method);
        return paymentOrderRepository.save(paymentOrder);
    }

    @Override
    public PaymentOrder getPaymentOrderByOrderId(Long paymentOrderId) throws Exception {
        return paymentOrderRepository.findById(paymentOrderId).orElseThrow(()->new Exception("Payment order not found"));
    }

    @Override
    public PaymentOrder getPaymentOrderByPaymentId(String paymentId) throws Exception {
        PaymentOrder paymentOrder = getPaymentOrderByOrderId(Long.parseLong(paymentId));
        if(paymentOrder==null){
            throw new Exception("Payment not found with payment id "+paymentId);
        }
        return paymentOrder;
    }

    @Override
    public Boolean proceedPaymentOrder(PaymentOrder paymentOrder, String paymentId) throws Exception {
        if(paymentOrder.getStatus().equals(PaymentOrderStatus.PENDING)){
            if(paymentOrder.getPaymentMethod().equals(PaymentMethod.STRIPE)){
                Stripe.apiKey =stripeSecretKey;
                Session retrievedSession  = Session.retrieve(paymentId);

                String status = retrievedSession.getStatus();
                Long amount = retrievedSession.getAmountTotal();

                if(status.equals("complete")){
                    log.info("Payment order completed {}");
                    Set<Order> orders = paymentOrder.getOrders();
                    for(Order order : orders){
                        order.setPaymentStatus(PaymentStatus.COMPLETED);
                        orderRepository.save(order);
                    }
                    paymentOrder.setStatus(PaymentOrderStatus.SUCCESS);
                    paymentOrderRepository.save(paymentOrder);
                    return true;
                }
                paymentOrder.setStatus(PaymentOrderStatus.FAILED);
                paymentOrderRepository.save(paymentOrder);
                return false;
            }
        }

        return null;
    }

    @Override
    public String createStripePaymentLink(User user, Long amount, Long orderId) throws Exception {
        Stripe.apiKey=stripeSecretKey;

        log.info("amount {}", amount);
        SessionCreateParams params = SessionCreateParams.builder()
//		        .setPaymentMethodTypes(Collections.singletonList("card")) // Phương thức thanh toán
                .setMode(SessionCreateParams.Mode.PAYMENT)
                .setSuccessUrl("http://localhost:5173/payment-success?orderId="+ orderId +"&paymentId={CHECKOUT_SESSION_ID}")
                .setCancelUrl("http://localhost:5173/payment-cancel")
                .addLineItem(
                        SessionCreateParams.LineItem.builder()
                                .setQuantity(1L)
                                .setPriceData(
                                        SessionCreateParams.LineItem.PriceData.builder()
                                                .setCurrency("usd")
                                                .setUnitAmount(amount * 100)

                                                .setProductData(
                                                        SessionCreateParams.LineItem.PriceData.ProductData.builder()
                                                                .setName("Top up wallet")
                                                                .build()
                                                )
                                                .build()
                                )
                                .build()
                )
                .build();

        try {

            Session session = Session.create(params);
            System.out.println("Session: " + session);



            String paymentIntentId = session.getId();


            PaymentLinkResponse res = new PaymentLinkResponse();
            res.setPayment_link_id(paymentIntentId);

            res.setPayment_link_url(session.getUrl());
            return session.getUrl();
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }
}
