package com.campus.lostfound.controller;

import com.campus.lostfound.model.*;
import com.campus.lostfound.repository.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class ReportController {

    @Autowired
    private ReportRepository reportRepo;

    @Autowired
    private ActivityRepository activityRepo;

    // ✅ CREATE REPORT (LOST / FOUND + MATCH)
    @PostMapping("/reports")
    public Report createReport(
            @RequestParam String title,
            @RequestParam String category,
            @RequestParam String type,
            @RequestParam String location,
            @RequestParam String date,
            @RequestParam MultipartFile file
    ) throws Exception {

        // 📁 Upload folder
        String uploadDir = System.getProperty("user.dir") + "/uploads/";
        Files.createDirectories(Paths.get(uploadDir));

        // 📸 Save file
        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Path path = Paths.get(uploadDir + fileName);
        Files.write(path, file.getBytes());

        // 📝 CREATE REPORT
        Report r = new Report();
        r.setTitle(title);
        r.setName(title); // 🔥 important
        r.setCategory(category);
        r.setType(type.toUpperCase());
        r.setLocation(location);
        r.setDate(LocalDate.parse(date));
        r.setStatus("PENDING");
        r.setImage(fileName);

        Report saved = reportRepo.save(r);

        // 🔥 ACTIVITY LOG
        ActivityLog act = new ActivityLog();
        act.setMessage(title + " reported");
        act.setType(type.toUpperCase());
        activityRepo.save(act);

        // 🔥🔥 AUTO MATCH (FOUND → LOST)
        if (type.equalsIgnoreCase("FOUND")) {

            List<Report> lostItems = reportRepo.findByType("LOST");

            for (Report lost : lostItems) {

                if (lost.getName() != null &&
                    lost.getCategory() != null &&
                    lost.getCategory().equalsIgnoreCase(category)) {

                    String lostTitle = lost.getName().toLowerCase();
                    String foundTitle = title.toLowerCase();

                    if (foundTitle.contains(lostTitle) || lostTitle.contains(foundTitle)) {

                        lost.setStatus("MATCHED");
                        saved.setStatus("MATCHED");

                        reportRepo.save(lost);
                        reportRepo.save(saved);

                        System.out.println("✅ MATCH FOUND: " + title);
                    }
                }
            }
        }

        return saved;
    }

    // ✅ GET ALL
    @GetMapping("/reports")
    public List<Report> getAllReports() {
        return reportRepo.findAll();
    }

    // ✅ DELETE
    @DeleteMapping("/reports/{id}")
    public String deleteReport(@PathVariable Long id) {
        reportRepo.deleteById(id);
        return "Deleted Successfully";
    }

    // ✅ UPDATE STATUS
    @PutMapping("/reports/{id}/status")
    public Report updateStatus(@PathVariable Long id, @RequestParam String status) {

        Report report = reportRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Report not found"));

        report.setStatus(status);
        return reportRepo.save(report);
    }

    // 🔥🔥 RETURN → RESOLVED (BOTH SIDES)
    @PutMapping("/reports/resolve/{id}")
    public ResponseEntity<?> resolveItem(@PathVariable Long id) {

        Report item = reportRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found"));

        // 🔥 find matching item
        List<Report> all = reportRepo.findAll();

        for (Report r : all) {

            if (r.getName() != null &&
                item.getName() != null &&
                r.getName().equalsIgnoreCase(item.getName()) &&
                !r.getId().equals(item.getId())) {

                r.setStatus("RESOLVED");
                reportRepo.save(r);
            }
        }

        item.setStatus("RESOLVED");
        reportRepo.save(item);

        return ResponseEntity.ok(item);
    }
}