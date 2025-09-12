package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.model.Deal;
import com.ecommerce.multivendor.model.HomeCategory;
import com.ecommerce.multivendor.repository.DealRepository;
import com.ecommerce.multivendor.repository.HomeCategoryRepository;
import com.ecommerce.multivendor.service.DealService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
public class DealServiceIml implements DealService {
    DealRepository dealRepository;
    HomeCategoryRepository homeCategoryRepository;
    @Override
    public List<Deal> getDeals() {
        return dealRepository.findAll();
    }

    @Override
    public Deal createDeal(Deal deal) {
        HomeCategory homeCategory = homeCategoryRepository.findById(deal.getHomeCategory().getId()).orElse(null);
        Deal newDeal = dealRepository.save(deal);
        newDeal.setHomeCategory(homeCategory);
        newDeal.setDiscount(deal.getDiscount());
        return dealRepository.save(newDeal);
    }


    @Override
    public Deal updateDeal(Deal deal,Long id) throws Exception {
        Deal existingDeal = dealRepository.findById(id).orElse(null);
        HomeCategory category = homeCategoryRepository.findById(deal.getHomeCategory().getId()).orElse(null);
        if (existingDeal != null) {
            if(deal.getDiscount() != null) {
                existingDeal.setDiscount(deal.getDiscount());
            }
            if(category != null) {
                existingDeal.setHomeCategory(category);
            }
            return dealRepository.save(existingDeal);
        }
        throw new Exception("Deal not found");
    }

    @Override
    public void deleteDeal(Long id) throws Exception {
        Deal oldDeal = dealRepository.findById(id).orElseThrow(()->
                new Exception("deal not found"));
        dealRepository.delete(oldDeal);
    }
}
