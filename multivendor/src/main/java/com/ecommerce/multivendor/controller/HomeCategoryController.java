package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.model.Home;
import com.ecommerce.multivendor.model.HomeCategory;
import com.ecommerce.multivendor.service.HomeCategoryService;
import com.ecommerce.multivendor.service.HomeService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE,makeFinal = true)
@RequiredArgsConstructor
public class HomeCategoryController {
    HomeCategoryService homeCategoryService;
    HomeService homeService;
    @PostMapping("/home/categories")
    public ResponseEntity<Home> createHomeCategories(
            @RequestBody List<HomeCategory> homeCategories) {
        List<HomeCategory> categories = homeCategoryService.createHomeCategories(homeCategories);
        Home home = homeService.createHomePageData(categories);
        return new ResponseEntity<>(home, HttpStatus.ACCEPTED);
    }

    @GetMapping("/admin/home-category")
    public ResponseEntity<List<HomeCategory>> getHomeCategory(
           ) {
        List<HomeCategory> categories = homeCategoryService.getAllHomeCategories();

        return new ResponseEntity<>(categories, HttpStatus.OK);
    }

    @PatchMapping("/admin/home-category/{id}")
    public ResponseEntity<HomeCategory> updateHomeCategory(@PathVariable("id") Long id,
                                                           @RequestBody HomeCategory homeCategory
    ) throws Exception {
        HomeCategory categories = homeCategoryService.updateHomeCategory(homeCategory,id);

        return new ResponseEntity<>(categories, HttpStatus.OK);
    }
}
