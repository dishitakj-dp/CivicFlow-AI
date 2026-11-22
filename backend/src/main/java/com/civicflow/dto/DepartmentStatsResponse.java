package com.civicflow.dto;

public class DepartmentStatsResponse {
    private String department;
    private String displayName;
    private long total;
    private long resolved;
    private long pending;
    private long inProgress;
    private long critical;
    private long overdue;
    private double resolutionRate;
    private double avgResolutionHours;

    public DepartmentStatsResponse() {}

    public DepartmentStatsResponse(String department, String displayName, long total, long resolved,
                                   long pending, long inProgress, long critical, long overdue,
                                   double resolutionRate, double avgResolutionHours) {
        this.department = department;
        this.displayName = displayName;
        this.total = total;
        this.resolved = resolved;
        this.pending = pending;
        this.inProgress = inProgress;
        this.critical = critical;
        this.overdue = overdue;
        this.resolutionRate = resolutionRate;
        this.avgResolutionHours = avgResolutionHours;
    }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getDisplayName() { return displayName; }
    public void setDisplayName(String displayName) { this.displayName = displayName; }

    public long getTotal() { return total; }
    public void setTotal(long total) { this.total = total; }

    public long getResolved() { return resolved; }
    public void setResolved(long resolved) { this.resolved = resolved; }

    public long getPending() { return pending; }
    public void setPending(long pending) { this.pending = pending; }

    public long getInProgress() { return inProgress; }
    public void setInProgress(long inProgress) { this.inProgress = inProgress; }

    public long getCritical() { return critical; }
    public void setCritical(long critical) { this.critical = critical; }

    public long getOverdue() { return overdue; }
    public void setOverdue(long overdue) { this.overdue = overdue; }

    public double getResolutionRate() { return resolutionRate; }
    public void setResolutionRate(double resolutionRate) { this.resolutionRate = resolutionRate; }

    public double getAvgResolutionHours() { return avgResolutionHours; }
    public void setAvgResolutionHours(double avgResolutionHours) { this.avgResolutionHours = avgResolutionHours; }
}
