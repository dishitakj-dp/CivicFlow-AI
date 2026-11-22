package com.civicflow.entity.enums;

public enum Priority {
    LOW(240, "Low Priority (10-day SLA)"),
    MEDIUM(120, "Medium Priority (5-day SLA)"),
    HIGH(48, "High Priority (48-hr SLA)"),
    CRITICAL(12, "Critical Emergency (12-hr SLA)");

    private final int slaHours;
    private final String description;

    Priority(int slaHours, String description) {
        this.slaHours = slaHours;
        this.description = description;
    }

    public int getSlaHours() {
        return slaHours;
    }

    public String getDescription() {
        return description;
    }

    public static Priority fromString(String text) {
        if (text == null) return MEDIUM;
        for (Priority p : Priority.values()) {
            if (p.name().equalsIgnoreCase(text.trim())) {
                return p;
            }
        }
        return MEDIUM;
    }
}
