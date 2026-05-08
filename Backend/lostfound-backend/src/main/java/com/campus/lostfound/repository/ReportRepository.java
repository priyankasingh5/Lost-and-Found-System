package com.campus.lostfound.repository;

import com.campus.lostfound.model.Report;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import com.campus.lostfound.controller.*;
public interface ReportRepository extends JpaRepository<Report, Long> {

    // 🔹 Count by type (LOST / FOUND)
    Long countByType(String type);

    // 🔹 Count by status (PENDING / RESOLVED)
    Long countByStatus(String status);

    // 🔹 Monthly count (for charts)
    @Query("SELECT COUNT(r) FROM Report r WHERE MONTH(r.date) = :month")
    Long countByMonth(@Param("month") int month);

    // 🔹 Latest reports (for activity section)
    List<Report> findTop5ByOrderByIdDesc();
    List<Report> findByType(String type);
    List<Report> findTop5ByOrderByCreatedAtDesc();
    
}