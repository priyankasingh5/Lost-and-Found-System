package com.campus.lostfound.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.campus.lostfound.model.User;
import com.campus.lostfound.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepo;

    
    // ✅ REGISTER METHOD (missing tha)
    public User register(User user) {
        System.out.println("🔥 Register API HIT");
        System.out.println("Name: " + user.getName());
        System.out.println("Email: " + user.getEmail());

        return userRepo.save(user);
    }
    // ✅ LOGIN METHOD
    public User login(String email, String password) {

        User user = userRepo.findByEmail(email);

        if (user != null && user.getPassword().trim().equals(password.trim())) {
            return user;
        }

        return null;
    }
}