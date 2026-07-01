package com.homeease.review.controller;

import com.homeease.review.model.Review;
import com.homeease.review.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {
    private final ReviewRepository repository;

    @PostMapping("/add")
    public ResponseEntity<Review> submitReview(@RequestBody Review review) {
        return ResponseEntity.ok(repository.save(review));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Review>> getAllReviews() {
        return ResponseEntity.ok(repository.findAll());
    }
}