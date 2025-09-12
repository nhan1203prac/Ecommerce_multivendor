package com.ecommerce.multivendor.request;

import com.ecommerce.multivendor.model.Category;
import com.ecommerce.multivendor.model.Review;
import com.ecommerce.multivendor.model.Seller;
import jakarta.persistence.CascadeType;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
@Data
public class CreateProductRequest {
    String title;
    String description;
    int mrpPrice;
    int sellingPrice;
    int quantity;
    String color;

    List<String> images;

    private String category;
    private String category2;
    private String category3;
    private String sizes;

}
