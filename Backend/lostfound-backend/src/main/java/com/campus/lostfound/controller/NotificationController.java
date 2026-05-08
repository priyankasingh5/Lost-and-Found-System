package com.campus.lostfound.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.campus.lostfound.model.Notification;
import com.campus.lostfound.service.NotificationService;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "*") // 🔥 important for React
public class NotificationController {

    @Autowired
    private NotificationService service;

    // 🔥 GET ALL
    @GetMapping
    public List<Notification> getAll(@RequestParam String userId) {
        return service.getAll(userId);
    }

    // 🔥 CREATE
    @PostMapping
    public Notification create(@RequestBody Notification notification) {
        return service.create(notification);
    }

    // 🔥 MARK AS READ
    @PutMapping("/{id}/read")
    public void markAsRead(@PathVariable Long id) {
        service.markAsRead(id);
    }

    // 🔥 DELETE
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}