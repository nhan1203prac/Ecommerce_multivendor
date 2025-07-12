package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.exception.ProductException;
import com.ecommerce.multivendor.exception.SellerException;
import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.model.Seller;
import com.ecommerce.multivendor.request.CreateProductRequest;
import com.ecommerce.multivendor.service.ProductService;
import com.ecommerce.multivendor.service.SellerService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@Slf4j
@RequestMapping("/api/sellers/products")
public class SellerProductController {
    SellerService sellerService;
    ProductService productService;
    @GetMapping
    public ResponseEntity<List<Product>> getproductBySellerId(@RequestHeader("Authorization") String token) throws SellerException {
        Seller seller = sellerService.getSellerProfile(token);
        return ResponseEntity.ok(productService.getProductBySellerId(seller.getId()));
    }

    @PostMapping
    public ResponseEntity<Product> createSeller(@RequestBody CreateProductRequest req,@RequestHeader("Authorization") String token) throws SellerException {
        Seller seller = sellerService.getSellerProfile(token);
        return ResponseEntity.status(HttpStatus.CREATED).body(productService.createProduct(req,seller));
    }
    @DeleteMapping("/{productId}")
    public ResponseEntity<Void> deleteSeller(@PathVariable("productId") Long productId)  {
        try {
            productService.deleteProduct(productId);
            return ResponseEntity.ok().build();
        }catch (ProductException e){
            log.error("Delete failed: {}", e.getMessage());
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}
