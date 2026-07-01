package com.homeease.review.dto;

public class ReviewRequest {
    private Long bookingId;        // 🎯 NEW: Linked Booking lifecycle reference ID
    private Long technicianId;     // 🎯 NEW: Linked Assigned Technician ID
    private int rating;
    private String comments;
    private String customerEmail;

    // Getters and Setters (Preserved cleanly)
    public Long getBookingId() { return bookingId; }
    public void setBookingId(Long bookingId) { this.bookingId = bookingId; }

    public Long getTechnicianId() { return technicianId; }
    public void setTechnicianId(Long technicianId) { this.technicianId = technicianId; }

    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }

    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }

    public String getCustomerEmail() { return customerEmail; }
    public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }
}