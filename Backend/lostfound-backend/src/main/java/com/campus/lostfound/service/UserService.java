package com.campus.lostfound.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.campus.lostfound.model.User;
import com.campus.lostfound.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // GET USER
    public User getUser(Long id) {
        return userRepository.findById(id).orElse(null);
    }

    // UPDATE USER
    public User updateUser(Long id, User updatedUser) {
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
}