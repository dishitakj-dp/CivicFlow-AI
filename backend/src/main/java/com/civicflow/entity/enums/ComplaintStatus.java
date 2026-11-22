package com.civicflow.entity.enums;

public enum ComplaintStatus {
    SUBMITTED("Submitted", "Complaint registered and awaiting officer review"),
    IN_PROGRESS("In Progress", "Dispatched to field team / inspection underway"),
    RESOLVED("Resolved", "Issue remediated and verified"),
    REJECTED("Rejected", "Duplicate, out of municipal jurisdiction or invalid"),
    ESCALATED("Escalated", "Breached SLA or requires urgent senior intervention");

    private final String label;
    private final String description;

    ComplaintStatus(String label, String description) {
        this.label = label;
        this.description = description;
    }

    public String getLabel() {
        return label;
    }

    public String getDescription() {
        return description;
    }

    public static ComplaintStatus fromString(String text) {
        if (text == null) return SUBMITTED;
        for (ComplaintStatus s : ComplaintStatus.values()) {
            if (s.name().equalsIgnoreCase(text.trim())) {
                return s;
            }
        }
        return SUBMITTED;
    }
}
