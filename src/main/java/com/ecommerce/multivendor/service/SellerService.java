package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.domain.AccountStatus;
import com.ecommerce.multivendor.exception.SellerException;
import com.ecommerce.multivendor.model.Seller;

import java.util.List;

public interface SellerService {
    Seller getSellerProfile(String jwt) throws SellerException;
    Seller createSeller(Seller seller) throws Exception;
    Seller getSellerById(Long id) throws SellerException;
    Seller getSellerByEmail(String email) throws SellerException;
    List<Seller> getAllSellers(AccountStatus status);
    Seller updateSeller(Long id, Seller seller) throws Exception;
    void deleteSeller(Long id);
    Seller verifyEmail(String email,String otp) throws Exception;
    Seller updateSellerAccountStatus(Long id, AccountStatus status) throws Exception;

}
