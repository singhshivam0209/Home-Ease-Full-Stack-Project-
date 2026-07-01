package com.homeease.review.controller;

import com.homeease.review.model.Review;
import com.homeease.review.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
// 🎯 SAFE INTERCEPTORS: Web browser security CORS handler alerts bypassed completely
public class ReviewController {

    private final ReviewService reviewService;

    // 🎯 CHIEF ENDPOINT: Binds systematic data variables payload directly inside target MySQL tables
    @PostMapping(value = "/add", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Review> saveReview(@RequestBody Review requestReview) {
        // Core business logic: captures bookingId & technicianId from React dropdown array mapping
        Review savedReview = reviewService.addReview(requestReview);
        return new ResponseEntity<>(savedReview, HttpStatus.CREATED);
    }

    // 🎯 PRESERVED: Retrieval architecture framework definitions intact
    @GetMapping(value = "/all", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<Review>> getAllReviews() {
        return new ResponseEntity<>(reviewService.getAllReviews(), HttpStatus.OK);
    }

    // 🎯 PRESERVED: Pulling rows subset filtered precisely by logged-in profile key
    @GetMapping(value = "/technician/{technicianId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<Review>> getByTechnicianId(@PathVariable Long technicianId) {
        return new ResponseEntity<>(reviewService.getReviewsByTechnicianId(technicianId), HttpStatus.OK);
    }

    @PutMapping(value = "/update/{id}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Review> updateReview(@PathVariable Long id, @RequestBody Map<String, Object> updateData) {
        return new ResponseEntity<>(reviewService.updateReview(id, updateData), HttpStatus.OK);
    }

    @DeleteMapping(value = "/delete/{id}")
    public ResponseEntity<String> deleteReview(@PathVariable Long id) {
        reviewService.deleteReview(id);
        return new ResponseEntity<>("Review deleted successfully from database", HttpStatus.OK);
    }
}