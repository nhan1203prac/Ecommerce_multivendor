package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.exception.ProductException;
import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.service.ProductService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequestMapping("/products")
public class ProductController {
    ProductService productService;

    @GetMapping("/{productId}")
    public ResponseEntity<Product> getProductById(@PathVariable("productId") Long productId) throws ProductException {
        return ResponseEntity.ok(productService.findProductById(productId));
    }
    @GetMapping("/search")
    public ResponseEntity<List<Product>> searchProduct(@RequestParam(value = "query",required=false) String query){
        return ResponseEntity.ok(productService.seacrhProducts(query));
    }

    @GetMapping
    public ResponseEntity<Page<Product>> getAllProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String brand,
            @RequestParam(required = false) String colors,
            @RequestParam(required = false) String sizes,
            @RequestParam(required = false) Integer minPrice,
            @RequestParam(required = false) Integer maxPrice,
            @RequestParam(required = false) Integer minDiscount,
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) String stock,
            @RequestParam(required = false, defaultValue = "0") Integer page
    ) {
        Page<Product> result = productService.getAllProduct(
                category, brand, colors, sizes,
                minPrice, maxPrice, minDiscount, sort, stock, page
        );
        return ResponseEntity.ok(result);
    }

}
