package com.civicflow.entity.enums;

public enum Sentiment {
    POSITIVE("Positive"),
    NEUTRAL("Neutral"),
    NEGATIVE("Negative / Distressed");

    private final String label;

    Sentiment(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }

    public static Sentiment fromString(String text) {
        if (text == null) return NEUTRAL;
        for (Sentiment s : Sentiment.values()) {
            if (s.name().equalsIgnoreCase(text.trim())) {
                return s;
            }
        }
        return NEUTRAL;
    }
}
