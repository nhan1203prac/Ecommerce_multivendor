package com.ecommerce.multivendor.service.iml;

import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.model.Review;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.repository.ReviewRepository;
import com.ecommerce.multivendor.request.CreateReviewRequest;
import com.ecommerce.multivendor.service.ReviewService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
public class ReviewServiceIml implements ReviewService {
    ReviewRepository reviewRepository;
    @Override
    public Review createReview(CreateReviewRequest review, User user, Product product) {
        Review newReview = new Review();
        newReview.setUser(user);
        newReview.setProduct(product);
        newReview.setReviewText(review.getReviewText());
        newReview.setRating(review.getReviewRating());
        newReview.setProductImages(review.getProductImages());

        product.getReviews().add(newReview);
        return reviewRepository.save(newReview);
    }

    @Override
    public List<Review> getReviewsByProductId(Long productId) {
        return reviewRepository.findByProductId(productId);
    }

    @Override
    public Review updateReview(Long reviewId, String reviewText, double rating, Long userId) throws Exception {
        Review review = getReviewById(reviewId);
        if(review.getUser().getId().equals(userId)){
            review.setReviewText(reviewText);
            review.setRating(rating);
            return reviewRepository.save(review);
        }
        throw new Exception("you can't update this review");
    }

    @Override
    public void deleteReview(Long reviewId, Long userId) throws Exception {
        Review review = getReviewById(reviewId);
        if(review.getUser().getId().equals(userId)) {
            reviewRepository.delete(review);
        }else{
            throw new Exception("you can't delete this review");
        }
    }

    @Override
    public Review getReviewById(Long reviewId) throws Exception {
        return reviewRepository.findById(reviewId).orElseThrow(() -> new Exception("Review not found"));
    }
}
