package com.campus.lostfound.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.campus.lostfound.model.ActivityLog;
import java.util.List;

public interface ActivityRepository extends JpaRepository<ActivityLog, Long> {

    List<ActivityLog> findTop10ByOrderByTimeDesc();

}
