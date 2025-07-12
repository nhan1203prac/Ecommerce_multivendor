package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.model.Seller;
import com.ecommerce.multivendor.model.SellerReport;

public interface SellerReportService {
    SellerReport getSellerReport(Seller seller);
    SellerReport updateSellerReport(SellerReport sellerReport);
}
