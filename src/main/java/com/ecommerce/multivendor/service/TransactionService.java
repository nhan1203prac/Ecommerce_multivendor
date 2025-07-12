package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.exception.SellerException;
import com.ecommerce.multivendor.model.Order;
import com.ecommerce.multivendor.model.Seller;
import com.ecommerce.multivendor.model.Transaction;

import java.util.List;

public interface TransactionService {
    Transaction createTransaction(Order order) throws SellerException;
    List<Transaction> findBySellerId(Seller seller);
    List<Transaction> getAllTransactions();

}
