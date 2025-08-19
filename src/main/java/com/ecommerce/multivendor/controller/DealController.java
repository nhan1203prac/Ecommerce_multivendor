package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.model.Deal;
import com.ecommerce.multivendor.response.ApiResponse;
import com.ecommerce.multivendor.service.DealService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequestMapping("/api/deals")
public class DealController {
    DealService dealService;

    @PostMapping()
    public ResponseEntity<Deal> createDeal(@RequestBody Deal deal) throws Exception{
        Deal createdDeal = dealService.createDeal(deal);
        return new ResponseEntity<>(createdDeal, HttpStatus.CREATED);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Deal> updateDeal(@PathVariable("id") Long id, @RequestBody Deal deal) throws Exception{
        Deal updateDeal = dealService.updateDeal(deal,id);
        return new ResponseEntity<>(updateDeal, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteDeal(@PathVariable("id") Long id) throws Exception
    {
        dealService.deleteDeal(id);
        ApiResponse apiResponse = new ApiResponse();
        apiResponse.setMessage("Deal deleted");
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }

    @GetMapping()
    public ResponseEntity<List<Deal>> getAllDeal() throws Exception
    {

        return new ResponseEntity<>(dealService.getDeals(), HttpStatus.OK);
    }
}


