package com.ecommerce.multivendor.service;

import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.model.Review;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.request.CreateReviewRequest;

import java.util.List;

public interface ReviewService {
    Review createReview(CreateReviewRequest review, User user, Product product);
    List<Review> getReviewsByProductId(Long productId);
    Review updateReview(Long reviewId, String reviewText, double rating,Long userId) throws Exception;
    void deleteReview(Long reviewId, Long userId) throws Exception;
    Review getReviewById(Long reviewId) throws Exception;
}
