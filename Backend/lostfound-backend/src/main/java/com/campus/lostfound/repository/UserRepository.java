package com.campus.lostfound.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.campus.lostfound.model.User;

public interface UserRepository extends JpaRepository<User, Long> {

    // ✅ ADD THIS LINE
    User findByEmail(String email);
}