package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.domain.HomeCategorySection;
import com.ecommerce.multivendor.model.Deal;
import com.ecommerce.multivendor.model.Home;
import com.ecommerce.multivendor.model.HomeCategory;
import com.ecommerce.multivendor.repository.DealRepository;
import com.ecommerce.multivendor.service.HomeService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class HomeServiceIml implements HomeService {
    DealRepository dealRepository;
    @Override
    public Home createHomePageData(List<HomeCategory> allCategories) {
        List<HomeCategory> gridCategories = allCategories.stream()
                .filter(cate->cate.getSection() == HomeCategorySection.GRID)
                .collect(Collectors.toList());

        List<HomeCategory> shopByCategories = allCategories.stream()
                .filter(cate->cate.getSection() == HomeCategorySection.SHOP_BY_CATEGORIES)
                .collect(Collectors.toList());

        List<HomeCategory> electricCategories = allCategories.stream()
                .filter(cate->cate.getSection() == HomeCategorySection.ELECTRIC_CATEGORIES)
                .collect(Collectors.toList());

        List<HomeCategory> dealCategories = allCategories.stream()
                .filter(cate->cate.getSection() == HomeCategorySection.DEALS)
                .collect(Collectors.toList());

        List<Deal> createDeals = new ArrayList<>();

        if(dealRepository.findAll().isEmpty()){
            List<Deal> deals = allCategories.stream()
                    .filter(cate->cate.getSection() == HomeCategorySection.DEALS)
                    .map(cate->new Deal(null,10,cate))
                    .collect(Collectors.toList());
            createDeals = dealRepository.saveAll(deals);
        }else{
            createDeals = dealRepository.findAll();
        }
        Home home = new Home();
        home.setGrid(gridCategories);
        home.setShopByCategories(shopByCategories);
        home.setElectricCategories(electricCategories);
        home.setDeals(createDeals);
        home.setDealCategories(dealCategories);
        return home;
    }
}
