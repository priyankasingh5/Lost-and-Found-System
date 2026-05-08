package com.campus.lostfound.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.campus.lostfound.model.User;
import com.campus.lostfound.repository.UserRepository;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository repo;

    // ================= LOGIN =================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {

        // 🔍 CHECK USER
        User existingUser = repo.findByEmail(user.getEmail());

        if (existingUser == null) {
            return ResponseEntity.status(404).body(Map.of(
                    "message", "User not found"
            ));
        }

        // 🔐 PASSWORD CHECK
        if (!existingUser.getPassword().equals(user.getPassword())) {
            return ResponseEntity.status(401).body(Map.of(
                    "message", "Invalid password"
            ));
        }

        // ✅ SUCCESS RESPONSE (NO PASSWORD)
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
        response.put("id", existingUser.getId());
        response.put("name", existingUser.getName());
        response.put("email", existingUser.getEmail());

        return ResponseEntity.ok(response);
    }

    // ================= REGISTER =================
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {

        // 🔍 CHECK EXISTING USER
        User existing = repo.findByEmail(user.getEmail());

        if (existing != null) {
            return ResponseEntity.status(400).body(Map.of(
                    "message", "User already exists"
            ));
        }

        // 🔐 DEFAULT ROLE (future use)
        user.setRole("USER");

        // ⚠️ FUTURE: password encryption (bcrypt)
        User savedUser = repo.save(user);

        return ResponseEntity.ok(Map.of(
                "message", "User registered successfully",
                "id", savedUser.getId()
        ));
    }
}