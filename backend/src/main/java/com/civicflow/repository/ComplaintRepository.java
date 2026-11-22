package com.civicflow.repository;

import com.civicflow.entity.Complaint;
import com.civicflow.entity.enums.ComplaintStatus;
import com.civicflow.entity.enums.Department;
import com.civicflow.entity.enums.Priority;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    Optional<Complaint> findByTrackingNumber(String trackingNumber);

    long countByStatus(ComplaintStatus status);

    long countByPriority(Priority priority);

    long countByDepartment(Department department);

    @Query("SELECT c FROM Complaint c WHERE " +
           "(:status IS NULL OR c.status = :status) AND " +
           "(:department IS NULL OR c.department = :department) AND " +
           "(:priority IS NULL OR c.priority = :priority) AND " +
           "(:search IS NULL OR :search = '' OR " +
           " LOWER(c.title) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           " LOWER(c.description) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           " LOWER(c.trackingNumber) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           " LOWER(c.citizenName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           " LOWER(c.location) LIKE LOWER(CONCAT('%', :search, '%'))) " +
           "ORDER BY c.createdAt DESC")
    List<Complaint> findWithFilters(
            @Param("status") ComplaintStatus status,
            @Param("department") Department department,
            @Param("priority") Priority priority,
            @Param("search") String search
    );

    @Query("SELECT c FROM Complaint c WHERE c.status NOT IN ('RESOLVED', 'REJECTED') AND c.slaDeadline < :now ORDER BY c.slaDeadline ASC")
    List<Complaint> findOverdueComplaints(@Param("now") LocalDateTime now);

    @Query("SELECT COUNT(c) FROM Complaint c WHERE c.status NOT IN ('RESOLVED', 'REJECTED') AND c.slaDeadline < :now")
    long countOverdueComplaints(@Param("now") LocalDateTime now);

    List<Complaint> findTop10ByOrderByCreatedAtDesc();

    List<Complaint> findByDepartment(Department department);

    @Query("SELECT c.department, COUNT(c) FROM Complaint c GROUP BY c.department")
    List<Object[]> countGroupedByDepartment();

    @Query("SELECT c.status, COUNT(c) FROM Complaint c GROUP BY c.status")
    List<Object[]> countGroupedByStatus();

    @Query("SELECT c.priority, COUNT(c) FROM Complaint c GROUP BY c.priority")
    List<Object[]> countGroupedByPriority();
}
