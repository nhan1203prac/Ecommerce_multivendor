package com.ecommerce.multivendor.model;

import com.ecommerce.multivendor.domain.HomeCategorySection;
import lombok.Data;

import java.util.List;
@Data
public class Home {

    private List<HomeCategory> grid;
    private List<HomeCategorySection> shopByCategories;
    private List<HomeCategorySection> electricCategories;
    private List<HomeCategorySection> dealCategories;
    private List<Deal> deals;
}
