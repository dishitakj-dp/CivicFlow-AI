package com.civicflow.service;

import com.civicflow.dto.DashboardStatsResponse;
import com.civicflow.dto.DepartmentStatsResponse;
import com.civicflow.entity.Complaint;
import com.civicflow.entity.enums.ComplaintStatus;
import com.civicflow.entity.enums.Department;
import com.civicflow.entity.enums.Priority;
import com.civicflow.entity.enums.Sentiment;
import com.civicflow.repository.ComplaintRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.*;

@Service
@Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {

    private final ComplaintRepository complaintRepository;

    public DashboardServiceImpl(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    @Override
    public DashboardStatsResponse getDashboardStats() {
        List<Complaint> allComplaints = complaintRepository.findAll();
        LocalDateTime now = LocalDateTime.now();

        long total = allComplaints.size();
        long resolved = 0;
        long inProgress = 0;
        long submitted = 0;
        long escalated = 0;
        long critical = 0;
        long overdue = 0;

        double totalResolutionHours = 0;
        long resolvedWithTimeCount = 0;

        Map<String, Long> statusBreakdown = new LinkedHashMap<>();
        for (ComplaintStatus s : ComplaintStatus.values()) {
            statusBreakdown.put(s.name(), 0L);
        }

        Map<String, Long> priorityBreakdown = new LinkedHashMap<>();
        for (Priority p : Priority.values()) {
            priorityBreakdown.put(p.name(), 0L);
        }

        Map<String, Long> departmentBreakdown = new LinkedHashMap<>();
        for (Department d : Department.values()) {
            departmentBreakdown.put(d.name(), 0L);
        }

        Map<String, Long> sentimentBreakdown = new LinkedHashMap<>();
        for (Sentiment s : Sentiment.values()) {
            sentimentBreakdown.put(s.name(), 0L);
        }

        for (Complaint c : allComplaints) {
            // Status counts
            if (c.getStatus() != null) {
                statusBreakdown.put(c.getStatus().name(), statusBreakdown.getOrDefault(c.getStatus().name(), 0L) + 1);
                if (c.getStatus() == ComplaintStatus.RESOLVED) {
                    resolved++;
                    if (c.getResolvedAt() != null && c.getCreatedAt() != null) {
                        double hours = Duration.between(c.getCreatedAt(), c.getResolvedAt()).toMinutes() / 60.0;
                        if (hours > 0) {
                            totalResolutionHours += hours;
                            resolvedWithTimeCount++;
                        }
                    }
                } else if (c.getStatus() == ComplaintStatus.IN_PROGRESS) {
                    inProgress++;
                } else if (c.getStatus() == ComplaintStatus.SUBMITTED) {
                    submitted++;
                } else if (c.getStatus() == ComplaintStatus.ESCALATED) {
                    escalated++;
                }
            }

            // Priority counts
            if (c.getPriority() != null) {
                priorityBreakdown.put(c.getPriority().name(), priorityBreakdown.getOrDefault(c.getPriority().name(), 0L) + 1);
                if (c.getPriority() == Priority.CRITICAL) {
                    critical++;
                }
            }

            // Department counts
            if (c.getDepartment() != null) {
                departmentBreakdown.put(c.getDepartment().name(), departmentBreakdown.getOrDefault(c.getDepartment().name(), 0L) + 1);
            }

            // Sentiment counts
            if (c.getSentiment() != null) {
                sentimentBreakdown.put(c.getSentiment().name(), sentimentBreakdown.getOrDefault(c.getSentiment().name(), 0L) + 1);
            }

            // Overdue check
            if (c.isOverdue()) {
                overdue++;
            }
        }

        long pending = submitted + inProgress + escalated;
        double resolutionRate = total > 0 ? (resolved * 100.0) / total : 0.0;
        double avgResolutionHours = resolvedWithTimeCount > 0 ? (totalResolutionHours / resolvedWithTimeCount) : 18.5;
        double slaCompliance = total > 0 ? Math.max(0, ((total - overdue) * 100.0) / total) : 100.0;

        DashboardStatsResponse response = new DashboardStatsResponse();
        response.setTotalComplaints(total);
        response.setResolvedComplaints(resolved);
        response.setPendingComplaints(pending);
        response.setInProgressComplaints(inProgress);
        response.setCriticalComplaints(critical);
        response.setOverdueComplaints(overdue);
        response.setResolutionRate(Math.round(resolutionRate * 10.0) / 10.0);
        response.setAvgResolutionHours(Math.round(avgResolutionHours * 10.0) / 10.0);
        response.setSlaComplianceRate(Math.round(slaCompliance * 10.0) / 10.0);
        response.setStatusBreakdown(statusBreakdown);
        response.setPriorityBreakdown(priorityBreakdown);
        response.setDepartmentBreakdown(departmentBreakdown);
        response.setSentimentBreakdown(sentimentBreakdown);

        return response;
    }

    @Override
    public List<DepartmentStatsResponse> getDepartmentStats() {
        List<Complaint> allComplaints = complaintRepository.findAll();
        Map<Department, List<Complaint>> byDept = new EnumMap<>(Department.class);

        for (Department d : Department.values()) {
            byDept.put(d, new ArrayList<>());
        }
        for (Complaint c : allComplaints) {
            if (c.getDepartment() != null) {
                byDept.computeIfAbsent(c.getDepartment(), k -> new ArrayList<>()).add(c);
            }
        }

        List<DepartmentStatsResponse> result = new ArrayList<>();
        for (Department dept : Department.values()) {
            List<Complaint> deptComplaints = byDept.getOrDefault(dept, Collections.emptyList());
            long total = deptComplaints.size();
            long resolved = 0;
            long inProgress = 0;
            long pending = 0;
            long critical = 0;
            long overdue = 0;
            double totalHours = 0;
            long resolvedCount = 0;

            for (Complaint c : deptComplaints) {
                if (c.getStatus() == ComplaintStatus.RESOLVED) {
                    resolved++;
                    if (c.getResolvedAt() != null && c.getCreatedAt() != null) {
                        double hours = Duration.between(c.getCreatedAt(), c.getResolvedAt()).toMinutes() / 60.0;
                        if (hours > 0) {
                            totalHours += hours;
                            resolvedCount++;
                        }
                    }
                } else {
                    pending++;
                    if (c.getStatus() == ComplaintStatus.IN_PROGRESS) {
                        inProgress++;
                    }
                }

                if (c.getPriority() == Priority.CRITICAL) {
                    critical++;
                }

                if (c.isOverdue()) {
                    overdue++;
                }
            }

            double resolutionRate = total > 0 ? (resolved * 100.0) / total : 0.0;
            double avgHours = resolvedCount > 0 ? (totalHours / resolvedCount) : 16.0;

            result.add(new DepartmentStatsResponse(
                    dept.name(),
                    dept.getDisplayName(),
                    total,
                    resolved,
                    pending,
                    inProgress,
                    critical,
                    overdue,
                    Math.round(resolutionRate * 10.0) / 10.0,
                    Math.round(avgHours * 10.0) / 10.0
            ));
        }

        return result;
    }
}
