package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.model.Home;
import com.ecommerce.multivendor.model.HomeCategory;

import java.util.List;

public interface HomeService {
    public Home createHomePageData(List<HomeCategory> allCategories);
}
