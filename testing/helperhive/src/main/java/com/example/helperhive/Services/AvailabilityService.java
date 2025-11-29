package com.example.helperhive.Services;

import com.example.helperhive.Repository.ServiceAvailabilityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AvailabilityService {

    @Autowired
    private ServiceAvailabilityRepository repository;

    public boolean isServiceAvailable(String location) {
        return repository.existsByLocationIgnoreCase(location);
    }
}
