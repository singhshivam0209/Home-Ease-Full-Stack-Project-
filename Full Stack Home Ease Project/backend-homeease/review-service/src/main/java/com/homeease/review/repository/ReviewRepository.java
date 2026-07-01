package com.homeease.review.repository;

import com.homeease.review.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {

    // Bas yahi ek custom method aayega.
    // save(), findAll(), delete() sab JpaRepository apne aap de dega!
    List<Review> findByCustomerEmail(String customerEmail);

}