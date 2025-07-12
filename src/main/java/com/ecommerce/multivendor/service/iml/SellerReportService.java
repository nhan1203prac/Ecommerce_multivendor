package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.model.Seller;
import com.ecommerce.multivendor.model.SellerReport;
import com.ecommerce.multivendor.repository.SellerReportRepository;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class SellerReportService implements com.ecommerce.multivendor.service.SellerReportService {
    SellerReportRepository sellerReportRepository;

    @Override
    public SellerReport getSellerReport(Seller seller) {
        SellerReport sl = sellerReportRepository.findBySellerId(seller.getId());
        if(sl == null) {
            SellerReport sr = new SellerReport();
            sr.setSeller(seller);
            return sellerReportRepository.save(sr);
        }
        return sl;
    }

    @Override
    public SellerReport updateSellerReport(SellerReport sellerReport) {
        return sellerReportRepository.save(sellerReport);
    }
}
