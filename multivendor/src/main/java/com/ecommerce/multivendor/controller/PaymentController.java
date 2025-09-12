package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.model.*;
import com.ecommerce.multivendor.repository.CartRepository;
import com.ecommerce.multivendor.repository.SellerRepository;
import com.ecommerce.multivendor.response.ApiResponse;
import com.ecommerce.multivendor.response.PaymentLinkResponse;
import com.ecommerce.multivendor.service.*;
import com.ecommerce.multivendor.service.iml.SellerReportService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payment")
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
@RequiredArgsConstructor
public class PaymentController {
    UserService userService;
    PaymentService paymentService;
    SellerService sellerService;
    OrderService orderService;
    SellerRepository sellerRepository;
    SellerReportService sellerReportService;
    TransactionService transactionService;
    CartRepository cartRepository;
    @GetMapping("{paymentOrderId}")
    public ResponseEntity<ApiResponse> paymentSuccessHandle(@PathVariable("paymentOrderId") String paymentOrderId,
                                                            @RequestParam("paymentId")String paymentId,
                                                            @RequestHeader("Authorization") String token) throws Exception {
        User user = userService.findUserByJwtToken(token);
        PaymentLinkResponse res = new PaymentLinkResponse();
        PaymentOrder paymentOrder = paymentService.getPaymentOrderByPaymentId(paymentOrderId);
        for(Order order: paymentOrder.getOrders() ){
            Transaction createTransaction = transactionService.createTransaction(order);
        }
        boolean paymentSuccess = paymentService.proceedPaymentOrder(paymentOrder,paymentId);
        if(paymentSuccess){
            for(Order order : paymentOrder.getOrders()){
                Seller seller = sellerService.getSellerById(order.getSellerId());
                SellerReport report = sellerReportService.getSellerReport(seller);
                report.setTotalOrders(report.getTotalOrders() + 1);
                report.setTotalEarnings((long) (report.getTotalEarnings() + order.getTotalSellingPrice()));
                report.setTotalSales(report.getTotalSales() + order.getOrderItems().size());
                sellerReportService.updateSellerReport(report);
            }
            Cart cart = cartRepository.findByUserId(user.getId());
            if(cart==null){
                throw new RuntimeException("Cart not found for user: " + user.getId());
            }
            cart.getCartItems().clear();
            cart.setTotalItem(0);
            cart.setTotalSellingPrice(0);
            cart.setTotalMrpPrice(0);
            cart.setDiscount(0);
            cart.setCouponCode(null);

            cartRepository.save(cart);


        }
        ApiResponse apiResponse = new ApiResponse();
        apiResponse.setMessage("Payment successful");
        return new ResponseEntity<>(apiResponse, HttpStatus.CREATED);
    }

}
