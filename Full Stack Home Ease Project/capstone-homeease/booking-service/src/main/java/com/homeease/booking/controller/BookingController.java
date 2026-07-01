package com.homeease.booking.controller;

import com.homeease.booking.model.JobBooking;
import com.homeease.booking.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
// 🎯 FIXED CORS INTEGRITY: Duplicate CrossOrigin context annotation clean taaki Gateway proxy multiple values header crash na kare
public class BookingController {

    private final BookingService bookingService;

    @GetMapping("/{id}")
    public ResponseEntity<JobBooking> getBookingById(@PathVariable Long id) {
        JobBooking booking = bookingService.getBookingById(id);
        return ResponseEntity.ok(booking);
    }

    // 1. CREATE BOOKING (Price Generation Switching Engine Intact)
    @PostMapping("/create")
    public ResponseEntity<JobBooking> createBooking(@RequestBody JobBooking booking) {
        // Logical Reasoning: Booking create hote hi category ke hisaab se price set kar rahe hain
        double basePrice = switch (booking.getServiceCategory().toLowerCase()) {
            case "plumbing" -> 250.0;
            case "electrical" -> 350.0;
            case "ac repair" -> 600.0;
            case "painting" -> 2000.0;
            case "pest control" -> 800.0;
            case "home salon" -> 1000.0;
            default -> 300.0;
        };

        booking.setPrice(basePrice);
        booking.setPaymentStatus("PENDING"); // 🎯 INITIAL STATE INTERLOCK FOR BILLING LOOP
        booking.setStatus("NEW"); // Default status hamesha NEW rahega

        JobBooking savedBooking = bookingService.createBooking(booking);
        return new ResponseEntity<>(savedBooking, HttpStatus.CREATED);
    }

    // 2. UPDATE BOOKING (Purana Feature Status Transformer)
    @PutMapping("/update/{id}")
    public ResponseEntity<JobBooking> updateBooking(@PathVariable Long id, @RequestBody Map<String, String> updateData) {
        JobBooking updatedBooking = bookingService.updateBookingStatus(id, updateData);
        return new ResponseEntity<>(updatedBooking, HttpStatus.OK);
    }

    // 3. GET ALL BOOKINGS (🎯 FOR TECHNICIANS: Returns combined bookings made by all different customers)
    @GetMapping("/all")
    public ResponseEntity<List<JobBooking>> getAllBookings() {
        List<JobBooking> bookings = bookingService.getAllBookings();
        return new ResponseEntity<>(bookings, HttpStatus.OK);
    }

    // 4. GET BOOKINGS BY STATUS (Purana Feature)
    @GetMapping("/status/{status}")
    public ResponseEntity<List<JobBooking>> getBookingsByStatus(@PathVariable String status) {
        List<JobBooking> bookings = bookingService.getBookingsByStatus(status);
        return new ResponseEntity<>(bookings, HttpStatus.OK);
    }

    // 5. ACCEPT BOOKING (Simulation Engine Trigger: Moves Status to "CONFIRMED" -> Step 2)
    @PutMapping("/{id}/accept")
    public ResponseEntity<JobBooking> acceptBooking(@PathVariable Long id) {
        // Internal state updates mapped to CONFIRMED -> Step 2 on Customer Stepper panel
        JobBooking acceptedBooking = bookingService.acceptBooking(id);
        return new ResponseEntity<>(acceptedBooking, HttpStatus.OK);
    }

    // 6. COMPLETE BOOKING (Simulation Engine Trigger: Moves Status to "COMPLETED" -> Step 4)
    // 🎯 CRITICAL SYNC: Unlocks the active "CONFIRM PAYMENT" button panel on customer tracker dashboard view
    @PutMapping("/{id}/complete")
    public ResponseEntity<JobBooking> completeBooking(@PathVariable Long id) {
        JobBooking completedBooking = bookingService.completeBooking(id);
        return new ResponseEntity<>(completedBooking, HttpStatus.OK);
    }

    // 👇 ADMIN STATS (Revenue & Booking count)
    @GetMapping("/admin/stats")
    public ResponseEntity<Map<String, Object>> getAdminStats() {
        List<JobBooking> all = bookingService.getAllBookings();

        // Java Streams use karke revenue calculate kar rahe hain
        double totalRevenue = all.stream().mapToDouble(JobBooking::getPrice).sum();
        long activeJobs = all.stream().filter(b -> !"COMPLETED".equals(b.getStatus())).count();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalRevenue", totalRevenue);
        stats.put("totalBookings", all.size());
        stats.put("activeJobs", activeJobs);

        return ResponseEntity.ok(stats);
    }

    // ========================================================
    // 🔒 UPGRADED CUSTOMER CONFIRM PAYMENT INTERCEPTOR
    // ========================================================
    @PutMapping("/{id}/pay")
    public ResponseEntity<?> updatePaymentStatus(@PathVariable Long id, @RequestParam(required = false) String method) {
        JobBooking booking = bookingService.getBookingById(id);

        if (booking == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Target booking record node missing.");
        }

        // 🛡️ SECURITY SAFEGUARD RULES INTERLOCK:
        // Blocks any direct fraud transaction token manipulations if the technician hasn't completed the task yet!
        if (!"COMPLETED".equalsIgnoreCase(booking.getStatus())) {
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", "Payment routing rejected. Service job execution must be marked as COMPLETED by assigned technician first.");
            return ResponseEntity.badRequest().body(errorResponse);
        }

        // 🎯 TYPESAFE FALLBACK: Fallback string value mapping if request parameter arrives empty
        String finalPaymentMethod = (method != null && !method.trim().isEmpty()) ? method : "UPI";

        // Integrity conditions passed through safely, process payment settlement conversion token
        JobBooking updatedBooking = bookingService.updatePaymentStatus(id, finalPaymentMethod);
        return ResponseEntity.ok(updatedBooking);
    }

    // 👇 NEW FEATURE: MY BOOKINGS (🎯 SPECIFIC USER ISOLATION: Returns bookings of specific customer only)
    @GetMapping("/my-bookings/{email}")
    public ResponseEntity<List<JobBooking>> getMyBookings(@PathVariable String email) {
        List<JobBooking> myBookings = bookingService.getBookingsByEmail(email);
        return ResponseEntity.ok(myBookings);
    }

    // 👇 FIXED ENDPOINT: Frontend dashboard component connectivity ke liye (Isolate specific email datasets)
    @GetMapping("/customer/{email}")
    public ResponseEntity<List<JobBooking>> getBookingsByCustomer(@PathVariable String email) {
        // Logical Reason: Direct repository call hata kar layered service layer ka use kiya hai compilation errors se bachne ke liye
        List<JobBooking> bookings = bookingService.getBookingsByEmail(email);
        return ResponseEntity.ok(bookings);
    }
}