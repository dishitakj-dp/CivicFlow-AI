package com.civicflow.dto;

import com.civicflow.entity.AuditLog;
import com.civicflow.entity.Complaint;
import com.civicflow.entity.enums.ComplaintStatus;
import com.civicflow.entity.enums.Department;
import com.civicflow.entity.enums.Priority;
import com.civicflow.entity.enums.Sentiment;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;

public class ComplaintResponse {
    private Long id;
    private String trackingNumber;
    private String title;
    private String description;
    private String category;
    private Department department;
    private String departmentName;
    private Priority priority;
    private Sentiment sentiment;
    private ComplaintStatus status;
    private String location;
    private String citizenName;
    private String citizenEmail;
    private String citizenPhone;
    private String assignedOfficer;
    private String resolutionNotes;
    private Double confidenceScore;
    private String extractedKeywords;
    private Integer slaHours;
    private LocalDateTime slaDeadline;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime resolvedAt;
    private boolean overdue;
    private Long remainingHours;
    private List<AuditLog> auditLogs;

    public ComplaintResponse() {}

    public static ComplaintResponse fromEntity(Complaint c) {
        ComplaintResponse dto = new ComplaintResponse();
        dto.setId(c.getId());
        dto.setTrackingNumber(c.getTrackingNumber());
        dto.setTitle(c.getTitle());
        dto.setDescription(c.getDescription());
        dto.setCategory(c.getCategory());
        dto.setDepartment(c.getDepartment());
        dto.setDepartmentName(c.getDepartment() != null ? c.getDepartment().getDisplayName() : null);
        dto.setPriority(c.getPriority());
        dto.setSentiment(c.getSentiment());
        dto.setStatus(c.getStatus());
        dto.setLocation(c.getLocation());
        dto.setCitizenName(c.getCitizenName());
        dto.setCitizenEmail(c.getCitizenEmail());
        dto.setCitizenPhone(c.getCitizenPhone());
        dto.setAssignedOfficer(c.getAssignedOfficer());
        dto.setResolutionNotes(c.getResolutionNotes());
        dto.setConfidenceScore(c.getConfidenceScore());
        dto.setExtractedKeywords(c.getExtractedKeywords());
        dto.setSlaHours(c.getSlaHours());
        dto.setSlaDeadline(c.getSlaDeadline());
        dto.setCreatedAt(c.getCreatedAt());
        dto.setUpdatedAt(c.getUpdatedAt());
        dto.setResolvedAt(c.getResolvedAt());
        dto.setOverdue(c.isOverdue());

        if (c.getSlaDeadline() != null) {
            LocalDateTime refTime = c.getStatus() == ComplaintStatus.RESOLVED && c.getResolvedAt() != null
                    ? c.getResolvedAt()
                    : LocalDateTime.now();
            long hours = Duration.between(refTime, c.getSlaDeadline()).toHours();
            dto.setRemainingHours(hours);
        }

        return dto;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTrackingNumber() { return trackingNumber; }
    public void setTrackingNumber(String trackingNumber) { this.trackingNumber = trackingNumber; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public Department getDepartment() { return department; }
    public void setDepartment(Department department) { this.department = department; }

    public String getDepartmentName() { return departmentName; }
    public void setDepartmentName(String departmentName) { this.departmentName = departmentName; }

    public Priority getPriority() { return priority; }
    public void setPriority(Priority priority) { this.priority = priority; }

    public Sentiment getSentiment() { return sentiment; }
    public void setSentiment(Sentiment sentiment) { this.sentiment = sentiment; }

    public ComplaintStatus getStatus() { return status; }
    public void setStatus(ComplaintStatus status) { this.status = status; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getCitizenName() { return citizenName; }
    public void setCitizenName(String citizenName) { this.citizenName = citizenName; }

    public String getCitizenEmail() { return citizenEmail; }
    public void setCitizenEmail(String citizenEmail) { this.citizenEmail = citizenEmail; }

    public String getCitizenPhone() { return citizenPhone; }
    public void setCitizenPhone(String citizenPhone) { this.citizenPhone = citizenPhone; }

    public String getAssignedOfficer() { return assignedOfficer; }
    public void setAssignedOfficer(String assignedOfficer) { this.assignedOfficer = assignedOfficer; }

    public String getResolutionNotes() { return resolutionNotes; }
    public void setResolutionNotes(String resolutionNotes) { this.resolutionNotes = resolutionNotes; }

    public Double getConfidenceScore() { return confidenceScore; }
    public void setConfidenceScore(Double confidenceScore) { this.confidenceScore = confidenceScore; }

    public String getExtractedKeywords() { return extractedKeywords; }
    public void setExtractedKeywords(String extractedKeywords) { this.extractedKeywords = extractedKeywords; }

    public Integer getSlaHours() { return slaHours; }
    public void setSlaHours(Integer slaHours) { this.slaHours = slaHours; }

    public LocalDateTime getSlaDeadline() { return slaDeadline; }
    public void setSlaDeadline(LocalDateTime slaDeadline) { this.slaDeadline = slaDeadline; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public LocalDateTime getResolvedAt() { return resolvedAt; }
    public void setResolvedAt(LocalDateTime resolvedAt) { this.resolvedAt = resolvedAt; }

    public boolean isOverdue() { return overdue; }
    public void setOverdue(boolean overdue) { this.overdue = overdue; }

    public Long getRemainingHours() { return remainingHours; }
    public void setRemainingHours(Long remainingHours) { this.remainingHours = remainingHours; }

    public List<AuditLog> getAuditLogs() { return auditLogs; }
    public void setAuditLogs(List<AuditLog> auditLogs) { this.auditLogs = auditLogs; }
}
