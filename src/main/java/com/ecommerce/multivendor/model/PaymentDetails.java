package com.ecommerce.multivendor.model;

import com.ecommerce.multivendor.domain.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaymentDetails {
    String paymentId;
    String stripePaymentLinkId;
    String stripePaymentLinkReferenceId;
    String stripePaymentLinkStatus;
    String stripePaymentId;
    PaymentStatus status;
}
