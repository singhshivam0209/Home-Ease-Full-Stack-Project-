package com.homeease.review.service;

import com.homeease.review.exception.ReviewNotFoundException;
import com.homeease.review.model.Review;
import com.homeease.review.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;

    @Override
    public Review addReview(Review review) {
        return reviewRepository.save(review);
    }

    @Override
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    @Override
    public List<Review> getReviewsByTechnicianId(Long technicianId) {
        return reviewRepository.findByTechnicianId(technicianId);
    }

    @Override
    public Review updateReview(Long id, Map<String, Object> updateData) {
        Review existingReview = reviewRepository.findById(id)
                .orElseThrow(() -> new ReviewNotFoundException("Error: Review not found with ID: " + id));

        if (updateData.containsKey("rating")) {
            existingReview.setRating((Integer) updateData.get("rating"));
        }
        if (updateData.containsKey("comment")) {
            existingReview.setComment((String) updateData.get("comment"));
        }

        return reviewRepository.save(existingReview);
    }

    @Override
    public void deleteReview(Long id) {
        if (!reviewRepository.existsById(id)) {
            throw new ReviewNotFoundException("Error: Cannot delete, Review not found with ID: " + id);
        }
        reviewRepository.deleteById(id);
    }
}