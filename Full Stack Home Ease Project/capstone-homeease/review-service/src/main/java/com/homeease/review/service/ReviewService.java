package com.homeease.review.service;

import com.homeease.review.model.Review;
import java.util.List;
import java.util.Map;

public interface ReviewService {
    Review addReview(Review review);
    List<Review> getAllReviews();
    List<Review> getReviewsByTechnicianId(Long technicianId);
    Review updateReview(Long id, Map<String, Object> updateData);
    void deleteReview(Long id);
}