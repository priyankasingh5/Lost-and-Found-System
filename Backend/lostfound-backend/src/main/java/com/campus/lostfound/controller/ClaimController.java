package com.campus.lostfound.controller;

import com.campus.lostfound.model.*;
import com.campus.lostfound.repository.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.*;
import java.util.List;

@RestController
@RequestMapping("/api/claim")
@CrossOrigin("*")
public class ClaimController {

    @Autowired
    private ClaimRepository claimRepo;

    @Autowired
    private ReportRepository reportRepo;

    @Autowired
    private ActivityRepository activityRepo;

    // ================= GET ALL CLAIMS =================
    @GetMapping
    public List<Claim> getAllClaims() {
        return claimRepo.findAll();
    }

    // ================= CREATE CLAIM =================
    @PostMapping
    public Claim save(
            @RequestParam String reportId,
            @RequestParam String name,
            @RequestParam String phone,
            @RequestParam String email,
            @RequestParam String reason,
            @RequestParam String message,
            @RequestParam MultipartFile file
    ) throws Exception {

        // 📁 Upload folder
        String uploadDir = System.getProperty("user.dir") + "/uploads/";
        Files.createDirectories(Paths.get(uploadDir));

        // 📸 Save file
        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Path path = Paths.get(uploadDir + fileName);
        Files.write(path, file.getBytes());

        // 📝 CREATE CLAIM
        Claim c = new Claim();

        Long rId = Long.parseLong(reportId.trim());
        c.setReportId(rId);

        c.setName(name);
        c.setPhone(phone);
        c.setEmail(email);
        c.setReason(reason);
        c.setMessage(message);
        c.setFilePath(fileName);
        c.setStatus("PENDING");

        Claim saved = claimRepo.save(c);

        // 🔥 UPDATE REPORT STATUS → MATCHED (READY)
        Report report = reportRepo.findById(rId).orElseThrow();
        report.setStatus("MATCHED"); 
        report.setClaimed(true); 
        reportRepo.save(report);

        // 🔥 ACTIVITY LOG
        ActivityLog act = new ActivityLog();
        act.setMessage(name + " requested claim");
        act.setType("CLAIM");
        activityRepo.save(act);

        return saved;
    }

    // ================= ACCEPT CLAIM =================
    @PostMapping("/accept/{id}")
    public String acceptClaim(@PathVariable Long id) {

        Claim claim = claimRepo.findById(id).orElseThrow();

        // ✅ Claim approved
        claim.setStatus("APPROVED");
        claimRepo.save(claim);

        // 🔥 REPORT → RESOLVED
        Report report = reportRepo.findById(claim.getReportId()).orElseThrow();
        report.setStatus("RESOLVED");
        reportRepo.save(report);

        // 🔥 ACTIVITY
        ActivityLog act = new ActivityLog();
        act.setMessage("Item returned successfully");
        act.setType("RESOLVED");
        activityRepo.save(act);

        return "✅ Claim Accepted & Item Returned";
    }

    // ================= REJECT CLAIM =================
    @PostMapping("/reject/{id}")
    public String rejectClaim(@PathVariable Long id) {

        Claim claim = claimRepo.findById(id).orElseThrow();

        // ❌ Reject claim
        claim.setStatus("REJECTED");
        claimRepo.save(claim);

        // 🔥 REPORT → back to PENDING
        Report report = reportRepo.findById(claim.getReportId()).orElseThrow();
        report.setStatus("PENDING");
        report.setClaimed(false); 
        reportRepo.save(report);

        // 🔥 ACTIVITY
        ActivityLog act = new ActivityLog();
        act.setMessage("Claim rejected");
        act.setType("REJECTED");
        activityRepo.save(act);

        return "❌ Claim Rejected";
    }
}