package com.civicflow.entity.enums;

public enum Department {
    WATER("Water Supply & Drainage"),
    ELECTRICITY("Electricity & Power Grid"),
    ROADS("Roads & Traffic Infrastructure"),
    SANITATION("Sanitation & Waste Management"),
    PUBLIC_TRANSPORT("Public Transport & Transit"),
    OTHER("General Civic Services");

    private final String displayName;

    Department(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }

    public static Department fromString(String text) {
        if (text == null) return OTHER;
        for (Department d : Department.values()) {
            if (d.name().equalsIgnoreCase(text.trim()) || d.displayName.equalsIgnoreCase(text.trim())) {
                return d;
            }
        }
        return OTHER;
    }
}
