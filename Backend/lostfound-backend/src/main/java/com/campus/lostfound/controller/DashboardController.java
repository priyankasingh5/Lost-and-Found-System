package com.campus.lostfound.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.campus.lostfound.repository.*;
import com.campus.lostfound.model.*;

import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin("*")
public class DashboardController {

    @Autowired
    private ReportRepository reportRepo;

    @Autowired
    private ActivityRepository activityRepo;

    // ================= STATS =================
    @GetMapping("/stats")
    public Map<String, Long> stats() {

        Map<String, Long> map = new HashMap<>();

        map.put("lost", reportRepo.countByType("LOST"));
        map.put("found", reportRepo.countByType("FOUND"));
        map.put("pending", reportRepo.countByStatus("PENDING"));
        map.put("matched", reportRepo.countByStatus("MATCHED"));
        map.put("claimed", reportRepo.countByStatus("CLAIMED"));
        map.put("resolved", reportRepo.countByStatus("RESOLVED"));

        return map;
    }

    // ================= ACTIVITY (REAL DYNAMIC) =================
    @GetMapping("/activity")
    public List<ActivityLog> getActivity() {

        return activityRepo.findTop10ByOrderByTimeDesc();
    }

    // ================= MONTHLY (SAFE VERSION) =================
    @GetMapping("/monthly")
    public List<Map<String, Object>> monthly() {

        List<Map<String, Object>> list = new ArrayList<>();

        // 🔥 Dummy (safe) data — baad me DB logic add kar sakte ho
        list.add(Map.of("month", "Jan", "value", 2));
        list.add(Map.of("month", "Feb", "value", 5));
        list.add(Map.of("month", "Mar", "value", 8));
        list.add(Map.of("month", "Apr", "value", 3));

        return list;
    }
}