package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.exception.SellerException;
import com.ecommerce.multivendor.model.Order;
import com.ecommerce.multivendor.model.Seller;
import com.ecommerce.multivendor.model.Transaction;
import com.ecommerce.multivendor.repository.SellerRepository;
import com.ecommerce.multivendor.repository.TransactionRepository;
import com.ecommerce.multivendor.service.SellerService;
import com.ecommerce.multivendor.service.TransactionService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
@RequiredArgsConstructor
public class TransactionServiceIml implements TransactionService {

    TransactionRepository repository;
    SellerRepository sellerRepository;
    SellerService sellerService;
    private final TransactionRepository transactionRepository;

    @Override
    public Transaction createTransaction(Order order) throws SellerException {
        Seller seller = sellerService.getSellerById(order.getSellerId());
        Transaction transaction = new Transaction();
        transaction.setSeller(seller);
        transaction.setCustomer(order.getUser());
        transaction.setOrder(order);

        return transactionRepository.save(transaction);
    }

    @Override
    public List<Transaction> findBySellerId(Seller seller) {
        return transactionRepository.findBySellerId(seller.getId());
    }

    @Override
    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }
}
