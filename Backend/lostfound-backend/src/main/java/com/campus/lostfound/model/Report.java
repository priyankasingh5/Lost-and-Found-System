package com.campus.lostfound.model;

import java.time.LocalDate;
import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;

import com.campus.lostfound.repository.ReportRepository;

import jakarta.persistence.*;

@Entity
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String title;
    private String category;
    private String description;

    private String image;
    private String type;   // LOST / FOUND
    private String status; // PENDING / MATCHED / CLAIMED / RESOLVED

    private String location;
    private String userName;

    private LocalDate date;
    private boolean claimed = false;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
 

    // ✅ AUTO TIME + DEFAULT STATUS
    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();

        if (this.status == null) {
            this.status = "PENDING";
        }
    }

    @PreUpdate
    public void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    // ================= GETTERS =================

    public Long getId() { return id; }

    public String getName() { return name; }

    public String getTitle() { return title; }

    public String getCategory() { return category; }

    public String getDescription() { return description; }

    public String getImage() { return image; }

    public String getType() { return type; }

    public String getStatus() { return status; }

    public String getLocation() { return location; }

    public String getUserName() { return userName; }

    public LocalDate getDate() { return date; }

    public LocalDateTime getCreatedAt() { return createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }

    // ================= SETTERS =================

    public void setId(Long id) { this.id = id; }

    public void setName(String name) { this.name = name; }

    public void setTitle(String title) { this.title = title; }

    public void setCategory(String category) { this.category = category; }

    public void setDescription(String description) { this.description = description; }

    public void setImage(String image) { this.image = image; }

    public void setType(String type) { this.type = type; }

    public void setStatus(String status) { this.status = status; }

    public void setLocation(String location) { this.location = location; }

    public void setUserName(String userName) { this.userName = userName; }

    public void setDate(LocalDate date) { this.date = date; }

    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

	public boolean isClaimed() {
		return claimed;
	}

	public void setClaimed(boolean claimed) {
		this.claimed = claimed;
	}
}