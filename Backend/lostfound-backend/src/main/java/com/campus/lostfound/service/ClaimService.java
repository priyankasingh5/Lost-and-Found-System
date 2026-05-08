package com.campus.lostfound.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.campus.lostfound.model.Claim;
import com.campus.lostfound.model.Notification;
import com.campus.lostfound.model.Report;
import com.campus.lostfound.repository.ClaimRepository;
import com.campus.lostfound.repository.NotificationRepository;
import com.campus.lostfound.repository.ReportRepository;

@Service
public class ClaimService {

    @Autowired
    private ClaimRepository claimRepo;

    @Autowired
    private ReportRepository reportRepo;
    
    @Autowired
    private NotificationRepository notificationRepo;

    public void approveClaim(Long id) {

        Claim claim = claimRepo.findById(id).orElseThrow();

        // ✅ Update claim
        claim.setStatus("APPROVED");
        claimRepo.save(claim);

        // ✅ Update report
        Report report = reportRepo.findById(claim.getReportId()).orElseThrow();
        report.setStatus("RESOLVED");
        reportRepo.save(report);

        // 🔥 AUTO NOTIFICATION (CORRECT)
        Notification n = new Notification();
        n.setMessage("Your claim has been approved 🎉");
        n.setType("approved");

        // ✅ IMPORTANT FIX
        n.setUserId(claim.getUserId()); // 🔥 correct user

        notificationRepo.save(n);
    }
}