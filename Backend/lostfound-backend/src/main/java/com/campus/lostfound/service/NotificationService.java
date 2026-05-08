package com.campus.lostfound.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.campus.lostfound.repository.NotificationRepository;
import com.campus.lostfound.model.Notification;
import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository repo;

    // GET ALL
    public List<Notification> getAll(String userId) {
        return repo.findByUserIdOrderByCreatedAtDesc(userId);
    }

    // CREATE
    public Notification create(Notification notification) {
        return repo.save(notification);
    }

    // MARK AS READ
    public void markAsRead(Long id) {
        Notification n = repo.findById(id).orElseThrow();
        n.setReadStatus(true);
        repo.save(n);
    }

    // DELETE
    public void delete(Long id) {
        repo.deleteById(id);
    }
}