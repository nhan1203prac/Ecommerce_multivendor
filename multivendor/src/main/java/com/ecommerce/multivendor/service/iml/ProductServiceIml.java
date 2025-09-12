package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.exception.ProductException;
import com.ecommerce.multivendor.model.Category;
import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.model.Seller;
import com.ecommerce.multivendor.repository.CategoryRepository;
import com.ecommerce.multivendor.repository.ProductRepository;
import com.ecommerce.multivendor.request.CreateProductRequest;
import com.ecommerce.multivendor.service.ProductService;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.Predicate;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class ProductServiceIml implements ProductService {
    ProductRepository productRepository;
    CategoryRepository categoryRepository;
    @Override
    public Product createProduct(CreateProductRequest req, Seller seller) {
        Category category1 = categoryRepository.findByCategoryId(req.getCategory());
        if(category1 == null) {
            Category category = new Category();
            category.setCategoryId(req.getCategory());
            category.setName(category1.getName());
            category.setLevel(1);
            category1 = categoryRepository.save(category);

        }
        Category category2 = categoryRepository.findByCategoryId(req.getCategory2());
        if(category2 == null) {
            Category category = new Category();
            category.setCategoryId(req.getCategory2());
            category.setName(category2.getName());
            category.setLevel(2);
            category.setCategory(category1);
            category2 = categoryRepository.save(category);

        }
        Category category3 = categoryRepository.findByCategoryId(req.getCategory3());
        if(category3 == null) {
            Category category = new Category();
            category.setCategoryId(req.getCategory3());
            category.setLevel(3);
            category.setName(category3.getName());
            category.setCategory(category2);
            category3 = categoryRepository.save(category);
        }

        int discountPercentage = calcuateDiscountPercentage(req.getMrpPrice(), req.getSellingPrice());
        Product product = new Product();
        product.setCategory(category3);
        product.setSeller(seller);
        product.setDescription(req.getDescription());
        product.setCreatedAt(LocalDateTime.now());
        product.setTitle(req.getTitle());
        product.setColor(req.getColor());
        product.setSellingPrice(req.getSellingPrice());
        product.setImages(req.getImages());
        product.setMrpPrice(req.getMrpPrice());
        product.setQuantity(req.getQuantity());
        product.setSizes(req.getSizes());
        product.setDiscountPercentage(discountPercentage);
        return productRepository.save(product);
    }

    private int calcuateDiscountPercentage(int mrpPrice, int sellingPrice) {
        if(mrpPrice <=0){
            throw new IllegalArgumentException("mrpPrice must be greater than 0");
        }
        double discount = mrpPrice - sellingPrice;
        double discountPercentage = (discount / mrpPrice) * 100;
        return (int)discountPercentage;
    }

    @Override
    public void deleteProduct(Long productId) throws ProductException {
        Product product = findProductById(productId);
        productRepository.delete(product);
    }

    @Override
    public Product updateProduct(Long productId, Product product) throws ProductException {
        findProductById(productId);
        product.setId(productId);

        return productRepository.save(product);
    }

    @Override
    public Product findProductById(Long productId) throws ProductException {
        return productRepository.findById(productId).orElseThrow(() -> new ProductException("Product not found with id "+productId));
    }

    @Override
    public List<Product> seacrhProducts(String query) {
        if(query == null || query.isEmpty()) {
            return productRepository.findAll();
        }
        String keywords[] = query.toLowerCase().split("\\s+");
        Specification<Product> spec = (root,q,builder)->{
            Predicate pre =  builder.and(
                    Arrays.stream(keywords)
                            .map(kw->builder.or(
                                    builder.like(builder.lower(root.get("title")),"%"+kw+"%"),
                                    builder.like(builder.lower(root.get("category").get("name")),"%"+kw+"%")
                            ))
                            .toArray(Predicate[]::new)
            );
            return pre;
        };
        return productRepository.findAll(spec);
    }

    @Override
    public Page<Product> getAllProduct(String category, String brand, String colors, String sizes, Integer minPrice, Integer maxPrice,
                                       Integer minDiscount, String sort, String stock, Integer pageNumber) {
        Specification<Product> spec = (root,query,builder) ->{
            List<Predicate> predicates = new ArrayList<>();
            if(category != null){
                Join<Product,Category> categoryJoin = root.join("category");
                predicates.add(builder.equal(categoryJoin.get("categoryId"), category));
            }
            if(colors != null && !colors.isEmpty()){
                predicates.add(builder.equal(root.get("color"), colors));
            }
            if(sizes != null && !sizes.isEmpty()){
                predicates.add(builder.equal(root.get("sizes"), sizes));
            }
            if(minPrice != null){
                predicates.add(builder.greaterThanOrEqualTo(root.get("sellingPrice"), minPrice));
            }
            if(maxPrice != null){
                predicates.add(builder.lessThanOrEqualTo(root.get("sellingPrice"), maxPrice));
            }
            if(minDiscount != null){
                predicates.add(builder.greaterThanOrEqualTo(root.get("discountPercentage"), minDiscount));
            }
            if(stock != null ){
                predicates.add(builder.equal(root.get("stock"), stock));
            }
            return builder.and(predicates.toArray(new Predicate[0]));

        };
        Pageable pageable;
        if(sort!=null && !sort.isEmpty()){
            switch (sort){
                case "price_low":
                    pageable = PageRequest.of(pageNumber!=null?pageNumber:0, 10, Sort.by("SellingPrice")
                            .ascending());
                    break;
                case "price_high":
                    pageable = PageRequest.of(pageNumber!=null?pageNumber:0, 10, Sort.by("SellingPrice")
                            .descending());
                    break;
                default:
                    pageable = PageRequest.of(pageNumber!=null?pageNumber:0, 10, Sort.unsorted());
                    break;
            }

        }else{
            pageable = PageRequest.of(pageNumber!=null?pageNumber:0, 10,Sort.unsorted());
        }
        return productRepository.findAll(spec,pageable);
    }

    @Override
    public List<Product> getProductBySellerId(Long sellerId) {

        return productRepository.findProductBySellerId(sellerId);
    }
}
