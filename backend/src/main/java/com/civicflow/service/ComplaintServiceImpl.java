package com.civicflow.service;

import com.civicflow.dto.ClassificationResultDto;
import com.civicflow.dto.ComplaintRequest;
import com.civicflow.dto.ComplaintResponse;
import com.civicflow.dto.StatusUpdateRequest;
import com.civicflow.entity.AuditLog;
import com.civicflow.entity.Complaint;
import com.civicflow.entity.enums.ComplaintStatus;
import com.civicflow.entity.enums.Department;
import com.civicflow.entity.enums.Priority;
import com.civicflow.entity.enums.Sentiment;
import com.civicflow.exception.ResourceNotFoundException;
import com.civicflow.repository.AuditLogRepository;
import com.civicflow.repository.ComplaintRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.Year;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.stream.Collectors;

@Service
@Transactional
public class ComplaintServiceImpl implements ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final AuditLogRepository auditLogRepository;
    private final ClassificationEngine classificationEngine;
    private final Random random = new Random();

    private static final Map<Department, String> DEFAULT_OFFICERS = Map.of(
            Department.WATER, "Eng. Rajesh Sharma (Water Supply Div)",
            Department.ELECTRICITY, "Er. Suresh Kumar (Power Grid Operations)",
            Department.ROADS, "Er. Ananya Sen (Civic Infrastructure)",
            Department.SANITATION, "Insp. Ramesh Patil (Solid Waste Mgmt)",
            Department.PUBLIC_TRANSPORT, "Officer Vikram Rao (Transit Fleet)",
            Department.OTHER, "Admin Grievance Desk"
    );

    public ComplaintServiceImpl(ComplaintRepository complaintRepository,
                                AuditLogRepository auditLogRepository,
                                ClassificationEngine classificationEngine) {
        this.complaintRepository = complaintRepository;
        this.auditLogRepository = auditLogRepository;
        this.classificationEngine = classificationEngine;
    }

    @Override
    public ComplaintResponse createComplaint(ComplaintRequest request) {
        // Run AI classification
        ClassificationResultDto aiResult = classificationEngine.classify(request.getTitle(), request.getDescription());

        Complaint complaint = new Complaint();
        complaint.setTitle(request.getTitle().trim());
        complaint.setDescription(request.getDescription().trim());
        complaint.setLocation(request.getLocation().trim());
        complaint.setCitizenName(request.getCitizenName().trim());
        complaint.setCitizenEmail(request.getCitizenEmail() != null ? request.getCitizenEmail().trim() : null);
        complaint.setCitizenPhone(request.getCitizenPhone() != null ? request.getCitizenPhone().trim() : null);

        // Department assignment (use user choice if explicitly given, otherwise AI classification)
        if (request.getDepartment() != null && !request.getDepartment().trim().isEmpty() && !request.getDepartment().equalsIgnoreCase("AUTO")) {
            complaint.setDepartment(Department.fromString(request.getDepartment()));
        } else {
            complaint.setDepartment(aiResult.getDepartment());
        }

        // Priority assignment
        if (request.getPriority() != null && !request.getPriority().trim().isEmpty() && !request.getPriority().equalsIgnoreCase("AUTO")) {
            complaint.setPriority(Priority.fromString(request.getPriority()));
        } else {
            complaint.setPriority(aiResult.getPriority());
        }

        // Sentiment & Category
        complaint.setSentiment(aiResult.getSentiment());
        complaint.setCategory(request.getCategory() != null && !request.getCategory().trim().isEmpty()
                ? request.getCategory().trim()
                : aiResult.getCategory());

        complaint.setConfidenceScore(aiResult.getConfidenceScore());
        complaint.setExtractedKeywords(String.join(", ", aiResult.getMatchedKeywords()));

        // Assign default field officer
        complaint.setAssignedOfficer(DEFAULT_OFFICERS.getOrDefault(complaint.getDepartment(), "City Municipal Officer"));

        // Status & SLA
        complaint.setStatus(ComplaintStatus.SUBMITTED);
        LocalDateTime now = LocalDateTime.now();
        complaint.setCreatedAt(now);
        complaint.setUpdatedAt(now);
        complaint.setSlaHours(complaint.getPriority().getSlaHours());
        complaint.setSlaDeadline(now.plusHours(complaint.getSlaHours()));

        // Generate unique tracking number CF-2026-XXXXX
        String trackingNumber = "CF-" + Year.now().getValue() + "-" + (10000 + random.nextInt(90000));
        complaint.setTrackingNumber(trackingNumber);

        Complaint saved = complaintRepository.save(complaint);

        // Record initial audit entry
        AuditLog initialLog = new AuditLog(
                saved.getId(),
                null,
                ComplaintStatus.SUBMITTED,
                saved.getCitizenName() + " (Citizen)",
                "Complaint filed online. AI Engine classified to " + saved.getDepartment().getDisplayName() +
                " with " + saved.getPriority().name() + " Priority (" + (int)(saved.getConfidenceScore() * 100) + "% confidence)."
        );
        auditLogRepository.save(initialLog);

        ComplaintResponse response = ComplaintResponse.fromEntity(saved);
        response.setAuditLogs(List.of(initialLog));
        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ComplaintResponse> getComplaints(ComplaintStatus status, Department department, Priority priority, String search, Boolean overdue) {
        List<Complaint> complaints;
        if (Boolean.TRUE.equals(overdue)) {
            complaints = complaintRepository.findOverdueComplaints(LocalDateTime.now());
        } else {
            complaints = complaintRepository.findWithFilters(status, department, priority, search);
        }

        return complaints.stream()
                .map(ComplaintResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ComplaintResponse getComplaintById(Long id) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found with ID: " + id));

        ComplaintResponse response = ComplaintResponse.fromEntity(complaint);
        List<AuditLog> auditLogs = auditLogRepository.findByComplaintIdOrderByTimestampAsc(id);
        response.setAuditLogs(auditLogs);
        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public ComplaintResponse getComplaintByTrackingNumber(String trackingNumber) {
        Complaint complaint = complaintRepository.findByTrackingNumber(trackingNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found with Tracking Number: " + trackingNumber));

        ComplaintResponse response = ComplaintResponse.fromEntity(complaint);
        List<AuditLog> auditLogs = auditLogRepository.findByComplaintIdOrderByTimestampAsc(complaint.getId());
        response.setAuditLogs(auditLogs);
        return response;
    }

    @Override
    public ComplaintResponse updateStatus(Long id, StatusUpdateRequest request) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found with ID: " + id));

        ComplaintStatus oldStatus = complaint.getStatus();
        ComplaintStatus newStatus = ComplaintStatus.fromString(request.getStatus());

        complaint.setStatus(newStatus);
        complaint.setUpdatedAt(LocalDateTime.now());

        if (request.getOfficerName() != null && !request.getOfficerName().trim().isEmpty()) {
            complaint.setAssignedOfficer(request.getOfficerName().trim());
        }

        if (request.getResolutionNotes() != null && !request.getResolutionNotes().trim().isEmpty()) {
            complaint.setResolutionNotes(request.getResolutionNotes().trim());
        }

        if (newStatus == ComplaintStatus.RESOLVED) {
            complaint.setResolvedAt(LocalDateTime.now());
        }

        Complaint updated = complaintRepository.save(complaint);

        // Record Audit Log
        String changedBy = request.getOfficerName() != null && !request.getOfficerName().isEmpty()
                ? request.getOfficerName()
                : "Municipal Officer";
        String remarks = request.getRemarks() != null && !request.getRemarks().isEmpty()
                ? request.getRemarks()
                : "Status transitioned from " + oldStatus.getLabel() + " to " + newStatus.getLabel();

        AuditLog auditLog = new AuditLog(updated.getId(), oldStatus, newStatus, changedBy, remarks);
        auditLogRepository.save(auditLog);

        ComplaintResponse response = ComplaintResponse.fromEntity(updated);
        response.setAuditLogs(auditLogRepository.findByComplaintIdOrderByTimestampAsc(id));
        return response;
    }

    @Override
    public void deleteComplaint(Long id) {
        if (!complaintRepository.existsById(id)) {
            throw new ResourceNotFoundException("Complaint not found with ID: " + id);
        }
        complaintRepository.deleteById(id);
    }

    @Override
    public ClassificationResultDto previewClassification(String title, String description) {
        return classificationEngine.classify(title, description);
    }
}
