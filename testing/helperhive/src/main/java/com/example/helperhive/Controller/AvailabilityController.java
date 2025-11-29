package com.example.helperhive.Controller;

import com.example.helperhive.Services.AvailabilityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Enable CORS for all origins (modify as needed)
public class AvailabilityController {

    @Autowired
    private AvailabilityService availabilityService;

    @GetMapping("/checkAvailability")
    public AvailabilityResponse checkAvailability(@RequestParam String location) {
        boolean isAvailable = availabilityService.isServiceAvailable(location);
        return new AvailabilityResponse(isAvailable);
    }

    // Inner class for response
    public static class AvailabilityResponse {
        private boolean available;

        public AvailabilityResponse(boolean available) {
            this.available = available;
        }

        public boolean isAvailable() {
            return available;
        }

        public void setAvailable(boolean available) {
            this.available = available;
        }
    }
}
