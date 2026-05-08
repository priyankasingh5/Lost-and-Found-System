package com.campus.lostfound.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.campus.lostfound.model.User;
import com.campus.lostfound.repository.UserRepository;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // ✅ GET USER
    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {
        return userRepository.findById(id).orElse(null);
    }

    // ✅ UPDATE USER
    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User updatedUser) {
        User user = userRepository.findById(id).orElse(null);

        if (user != null) {
            user.setName(updatedUser.getName());
            user.setEmail(updatedUser.getEmail());
            user.setPhone(updatedUser.getPhone());
            user.setBio(updatedUser.getBio());
            user.setPhoto(updatedUser.getPhoto());
            user.setLanguage(updatedUser.getLanguage());
            user.setTheme(updatedUser.getTheme());

            return userRepository.save(user);
        }

        return null;
    }

    // 🔥 IMAGE UPLOAD API (YAHI ADD KARO)
    @PostMapping("/upload")
    public String uploadImage(@RequestParam("file") MultipartFile file) {
        System.out.println("File received: " + file.getOriginalFilename());

        // 👉 abhi dummy return
        return "http://localhost:8989/uploads/" + file.getOriginalFilename();
    }
}