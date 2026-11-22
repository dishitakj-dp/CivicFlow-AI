package com.civicflow.controller;

import com.civicflow.dto.ClassificationResultDto;
import com.civicflow.dto.ComplaintRequest;
import com.civicflow.dto.ComplaintResponse;
import com.civicflow.dto.StatusUpdateRequest;
import com.civicflow.entity.enums.ComplaintStatus;
import com.civicflow.entity.enums.Department;
import com.civicflow.entity.enums.Priority;
import com.civicflow.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "*")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping
    public ResponseEntity<ComplaintResponse> createComplaint(@Valid @RequestBody ComplaintRequest request) {
        ComplaintResponse created = complaintService.createComplaint(request);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<ComplaintResponse>> getComplaints(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String priority,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Boolean overdue
    ) {
        ComplaintStatus statusEnum = status != null && !status.trim().isEmpty() && !status.equalsIgnoreCase("ALL")
                ? ComplaintStatus.fromString(status)
                : null;
        Department deptEnum = department != null && !department.trim().isEmpty() && !department.equalsIgnoreCase("ALL")
                ? Department.fromString(department)
                : null;
        Priority priorityEnum = priority != null && !priority.trim().isEmpty() && !priority.equalsIgnoreCase("ALL")
                ? Priority.fromString(priority)
                : null;

        List<ComplaintResponse> list = complaintService.getComplaints(statusEnum, deptEnum, priorityEnum, search, overdue);
        return ResponseEntity.ok(list);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ComplaintResponse> getComplaintById(@PathVariable Long id) {
        ComplaintResponse complaint = complaintService.getComplaintById(id);
        return ResponseEntity.ok(complaint);
    }

    @GetMapping("/track/{trackingNumber}")
    public ResponseEntity<ComplaintResponse> getComplaintByTrackingNumber(@PathVariable String trackingNumber) {
        ComplaintResponse complaint = complaintService.getComplaintByTrackingNumber(trackingNumber);
        return ResponseEntity.ok(complaint);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ComplaintResponse> updateComplaintStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request
    ) {
        ComplaintResponse updated = complaintService.updateStatus(id, request);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteComplaint(@PathVariable Long id) {
        complaintService.deleteComplaint(id);
        return ResponseEntity.ok(Map.of("message", "Complaint deleted successfully", "id", id.toString()));
    }

    @PostMapping("/classify-preview")
    public ResponseEntity<ClassificationResultDto> previewClassification(@RequestBody Map<String, String> payload) {
        String title = payload.getOrDefault("title", "");
        String description = payload.getOrDefault("description", "");
        ClassificationResultDto result = complaintService.previewClassification(title, description);
        return ResponseEntity.ok(result);
    }
}
