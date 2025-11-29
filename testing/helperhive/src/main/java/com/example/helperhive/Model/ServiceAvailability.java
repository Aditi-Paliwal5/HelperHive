package com.example.helperhive.Model;

import javax.persistence.*;

@Entity
@Table(name = "service_availability")
public class ServiceAvailability {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false, unique=true)
    private String location;

    // Constructors
    public ServiceAvailability() {}

    public ServiceAvailability(String location) {
        this.location = location;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
}
