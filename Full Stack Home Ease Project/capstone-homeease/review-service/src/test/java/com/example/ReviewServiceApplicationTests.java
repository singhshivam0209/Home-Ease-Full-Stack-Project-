package com.example; // Agar aapka package kuch aur hai (jaise com.homeease.review), toh usko theek kar lena

import com.homeease.review.controller.ReviewController;
import com.homeease.review.model.Review;
import com.homeease.review.service.ReviewService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

class ReviewServiceApplicationTests {

    // 1. Ab hum Repository ki jagah Service ko mock karenge
    @Mock
    private ReviewService reviewService;

    @InjectMocks
    private ReviewController reviewController;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    // Test Case 1: Successfully add a new review
    @Test
    void testAddReview_Success() {
        Review requestReview = new Review();
        requestReview.setBookingId(101L);
        requestReview.setRating(5);
        requestReview.setComment("Great service!");

        Review savedReview = new Review();
        savedReview.setId(1L);
        savedReview.setBookingId(101L);
        savedReview.setRating(5);
        savedReview.setComment("Great service!");

        // Service ka method mock kiya hai
        when(reviewService.addReview(any(Review.class))).thenReturn(savedReview);

        // Controller ka naya method name 'saveReview' call kiya hai
        ResponseEntity<Review> response = reviewController.saveReview(requestReview);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertEquals(5, response.getBody().getRating());
        assertEquals(1L, response.getBody().getId());
    }

    // Test Case 2: Successfully get reviews by technician ID
    @Test
    void testGetReviewsByTechnician_Success() {
        Review r1 = new Review();
        r1.setTechnicianId(2L);
        r1.setRating(4);

        Review r2 = new Review();
        r2.setTechnicianId(2L);
        r2.setRating(5);

        // Service ka method mock kiya hai
        when(reviewService.getReviewsByTechnicianId(2L)).thenReturn(Arrays.asList(r1, r2));

        // Controller ka naya method name 'getByTechnicianId' call kiya hai
        ResponseEntity<List<Review>> response = reviewController.getByTechnicianId(2L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(2, response.getBody().size());
        verify(reviewService, times(1)).getReviewsByTechnicianId(2L);
    }

    // Test Case 3: Successfully delete a review
    @Test
    void testDeleteReview_Success() {
        // Service ka delete method mock kiya hai
        doNothing().when(reviewService).deleteReview(anyLong());

        ResponseEntity<String> response = reviewController.deleteReview(1L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("Review deleted successfully", response.getBody());
        verify(reviewService, times(1)).deleteReview(1L);
    }
}