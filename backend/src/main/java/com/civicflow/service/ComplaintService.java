package com.civicflow.service;

import com.civicflow.dto.ClassificationResultDto;
import com.civicflow.dto.ComplaintRequest;
import com.civicflow.dto.ComplaintResponse;
import com.civicflow.dto.StatusUpdateRequest;
import com.civicflow.entity.enums.ComplaintStatus;
import com.civicflow.entity.enums.Department;
import com.civicflow.entity.enums.Priority;

import java.util.List;

public interface ComplaintService {
    ComplaintResponse createComplaint(ComplaintRequest request);
    List<ComplaintResponse> getComplaints(ComplaintStatus status, Department department, Priority priority, String search, Boolean overdue);
    ComplaintResponse getComplaintById(Long id);
    ComplaintResponse getComplaintByTrackingNumber(String trackingNumber);
    ComplaintResponse updateStatus(Long id, StatusUpdateRequest request);
    void deleteComplaint(Long id);
    ClassificationResultDto previewClassification(String title, String description);
}
