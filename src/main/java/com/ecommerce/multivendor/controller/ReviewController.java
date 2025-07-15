package com.ecommerce.multivendor.controller;

import com.ecommerce.multivendor.model.Product;
import com.ecommerce.multivendor.model.Review;
import com.ecommerce.multivendor.model.User;
import com.ecommerce.multivendor.request.CreateReviewRequest;
import com.ecommerce.multivendor.response.ApiResponse;
import com.ecommerce.multivendor.service.ProductService;
import com.ecommerce.multivendor.service.ReviewService;
import com.ecommerce.multivendor.service.UserService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequiredArgsConstructor
@RequestMapping("/api")
public class ReviewController {
    ReviewService reviewService;
    UserService userService;
    ProductService productService;
    @GetMapping("/products/{productId}/reviews")
    public ResponseEntity<List<Review>> getReviewByProductId(
            @PathVariable("productId") Long productId) throws Exception{
        List<Review> reviews = reviewService.getReviewsByProductId(productId);
        return new ResponseEntity<>(reviews, HttpStatus.OK);
    }

    @PostMapping("/products/{productId}/reviews")
    public ResponseEntity<Review> writeReview(
            @RequestBody CreateReviewRequest request,
            @PathVariable("productId") Long productId,
            @RequestHeader("Authorization") String token) throws Exception {
        User user = userService.findUserByJwtToken(token);
        Product product = productService.findProductById(productId);
        Review review = reviewService.createReview(request, user, product);
        return ResponseEntity.ok(review);
    }

    @PatchMapping("/reviews/{reviewId}")
    public ResponseEntity<Review> updateReview(@RequestBody CreateReviewRequest req,
                                               @PathVariable("reviewId") Long reviewId,
                                               @RequestHeader("Authorization") String token) throws Exception {
        User user = userService.findUserByJwtToken(token);
        Review review = reviewService.updateReview(reviewId,req.getReviewText(),req.getReviewRating(),user.getId());
        return ResponseEntity.ok(review);

    }
    @DeleteMapping("/reviews/{reviewId}")
    public ResponseEntity<ApiResponse> deleteReview(@PathVariable("reviewId") Long reviewId,
                                                    @RequestHeader("Authorization") String token) throws Exception {
        User user = userService.findUserByJwtToken(token);
        reviewService.deleteReview(reviewId,user.getId());
        ApiResponse apiResponse = new ApiResponse();
        apiResponse.setMessage("Review deleted");
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }

}
