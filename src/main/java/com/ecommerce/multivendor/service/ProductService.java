package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.exception.ProductException;
import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.model.Seller;
import com.ecommerce.multivendor.request.CreateProductRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface ProductService {
    public Product createProduct(CreateProductRequest req, Seller seller);
    public void deleteProduct(Long productId) throws ProductException;
    public Product updateProduct(Long productId,Product product) throws ProductException;
    Product findProductById(Long productId) throws ProductException;
    List<Product> seacrhProducts(String query);
    public Page<Product> getAllProduct(String category,String brand,String colors,String sizes,
                                       Integer minPrice,Integer maxPrice,Integer minDiscount,
    String sort,String stock,Integer pageNumber);

    List<Product> getProductBySellerId(Long sellerId);
}
