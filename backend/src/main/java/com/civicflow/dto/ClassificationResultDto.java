package com.civicflow.dto;

import com.civicflow.entity.enums.Department;
import com.civicflow.entity.enums.Priority;
import com.civicflow.entity.enums.Sentiment;
import java.util.List;

public class ClassificationResultDto {
    private Department department;
    private Priority priority;
    private Sentiment sentiment;
    private String category;
    private double confidenceScore;
    private List<String> matchedKeywords;
    private String reasoning;
    private int slaHours;

    public ClassificationResultDto() {}

    public ClassificationResultDto(Department department, Priority priority, Sentiment sentiment,
                                   String category, double confidenceScore, List<String> matchedKeywords,
                                   String reasoning, int slaHours) {
        this.department = department;
        this.priority = priority;
        this.sentiment = sentiment;
        this.category = category;
        this.confidenceScore = confidenceScore;
        this.matchedKeywords = matchedKeywords;
        this.reasoning = reasoning;
        this.slaHours = slaHours;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Priority getPriority() {
        return priority;
    }

    public void setPriority(Priority priority) {
        this.priority = priority;
    }

    public Sentiment getSentiment() {
        return sentiment;
    }

    public void setSentiment(Sentiment sentiment) {
        this.sentiment = sentiment;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public double getConfidenceScore() {
        return confidenceScore;
    }

    public void setConfidenceScore(double confidenceScore) {
        this.confidenceScore = confidenceScore;
    }

    public List<String> getMatchedKeywords() {
        return matchedKeywords;
    }

    public void setMatchedKeywords(List<String> matchedKeywords) {
        this.matchedKeywords = matchedKeywords;
    }

    public String getReasoning() {
        return reasoning;
    }

    public void setReasoning(String reasoning) {
        this.reasoning = reasoning;
    }

    public int getSlaHours() {
        return slaHours;
    }

    public void setSlaHours(int slaHours) {
        this.slaHours = slaHours;
    }
}
