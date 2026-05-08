package com.campus.lostfound.repository;
import java.util.List;

import com.campus.lostfound.model.Claim;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClaimRepository extends JpaRepository<Claim, Long> {
	List<Claim> findByReportId(Long reportId);
}