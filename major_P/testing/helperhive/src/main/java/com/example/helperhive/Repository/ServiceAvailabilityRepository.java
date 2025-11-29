package com.example.helperhive.Repository;

import com.example.helperhive.Model.ServiceAvailability;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ServiceAvailabilityRepository extends JpaRepository<ServiceAvailability, Long> {
    boolean existsByLocationIgnoreCase(String location);
}
