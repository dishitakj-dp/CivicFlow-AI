package com.civicflow.service;

import com.civicflow.dto.ClassificationResultDto;
import com.civicflow.entity.enums.Department;
import com.civicflow.entity.enums.Priority;
import com.civicflow.entity.enums.Sentiment;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.regex.Pattern;

@Component
public class ClassificationEngine {

    private static final Map<Department, List<KeywordWeight>> DEPARTMENT_KEYWORDS = new EnumMap<>(Department.class);
    private static final List<KeywordWeight> CRITICAL_KEYWORDS = new ArrayList<>();
    private static final List<KeywordWeight> HIGH_KEYWORDS = new ArrayList<>();
    private static final List<KeywordWeight> MEDIUM_KEYWORDS = new ArrayList<>();
    private static final List<KeywordWeight> LOW_KEYWORDS = new ArrayList<>();

    private static final List<String> NEGATIVE_SENTIMENT_KEYWORDS = Arrays.asList(
            "worst", "pathetic", "furious", "terrible", "disaster", "horrible", "disgusting",
            "unacceptable", "suffering", "shameful", "crisis", "unbearable", "fed up",
            "reckless", "neglect", "hazard", "dangerous", "threat", "ruined", "failure",
            "sick", "agony", "urgent", "stink", "stench", "hopeless", "angry", "distressed"
    );

    private static final List<String> POSITIVE_SENTIMENT_KEYWORDS = Arrays.asList(
            "thank", "thanks", "appreciate", "grateful", "good job", "helpful", "resolved quickly",
            "polite", "prompt", "well done", "kudos", "courteous", "pleased", "satisfactory"
    );

    static {
        // Water Department Keywords
        DEPARTMENT_KEYWORDS.put(Department.WATER, Arrays.asList(
                new KeywordWeight("water supply", 5.0),
                new KeywordWeight("no water", 5.0),
                new KeywordWeight("pipe burst", 5.0),
                new KeywordWeight("water pipeline", 4.5),
                new KeywordWeight("pipeline", 4.0),
                new KeywordWeight("water leak", 4.5),
                new KeywordWeight("sewage", 4.5),
                new KeywordWeight("drainage", 4.0),
                new KeywordWeight("clogged drain", 4.5),
                new KeywordWeight("manhole", 4.0),
                new KeywordWeight("gutter", 3.5),
                new KeywordWeight("contaminated water", 5.0),
                new KeywordWeight("dirty water", 4.5),
                new KeywordWeight("drinking water", 4.5),
                new KeywordWeight("water tanker", 4.0),
                new KeywordWeight("low pressure", 4.0),
                new KeywordWeight("borewell", 4.0),
                new KeywordWeight("sump", 3.5),
                new KeywordWeight("tap water", 4.0),
                new KeywordWeight("waterlogging", 4.0),
                new KeywordWeight("stagnant water", 4.0),
                new KeywordWeight("water", 2.5),
                new KeywordWeight("leakage", 3.0),
                new KeywordWeight("overflow", 3.0)
        ));

        // Electricity Department Keywords
        DEPARTMENT_KEYWORDS.put(Department.ELECTRICITY, Arrays.asList(
                new KeywordWeight("electricity", 4.5),
                new KeywordWeight("power cut", 5.0),
                new KeywordWeight("power outage", 5.0),
                new KeywordWeight("blackout", 5.0),
                new KeywordWeight("electric pole", 5.0),
                new KeywordWeight("fallen pole", 5.5),
                new KeywordWeight("live wire", 6.0),
                new KeywordWeight("hanging wire", 5.0),
                new KeywordWeight("sparking", 5.0),
                new KeywordWeight("transformer", 5.0),
                new KeywordWeight("voltage fluctuation", 4.5),
                new KeywordWeight("high voltage", 4.5),
                new KeywordWeight("low voltage", 4.0),
                new KeywordWeight("street light", 4.0),
                new KeywordWeight("streetlight", 4.0),
                new KeywordWeight("dark street", 3.5),
                new KeywordWeight("short circuit", 5.0),
                new KeywordWeight("current shock", 6.0),
                new KeywordWeight("electric shock", 6.0),
                new KeywordWeight("meter burnt", 5.0),
                new KeywordWeight("power surge", 4.0),
                new KeywordWeight("feeder", 3.5),
                new KeywordWeight("substation", 4.0),
                new KeywordWeight("power", 2.5),
                new KeywordWeight("wire", 3.0)
        ));

        // Roads & Infrastructure Keywords
        DEPARTMENT_KEYWORDS.put(Department.ROADS, Arrays.asList(
                new KeywordWeight("pothole", 5.0),
                new KeywordWeight("potholes", 5.0),
                new KeywordWeight("road damage", 4.5),
                new KeywordWeight("broken road", 4.5),
                new KeywordWeight("asphalt", 4.0),
                new KeywordWeight("traffic light", 5.0),
                new KeywordWeight("traffic signal", 5.0),
                new KeywordWeight("signal broken", 5.0),
                new KeywordWeight("crater", 4.5),
                new KeywordWeight("caved in", 4.5),
                new KeywordWeight("road divider", 4.0),
                new KeywordWeight("footpath", 4.0),
                new KeywordWeight("sidewalk", 4.0),
                new KeywordWeight("speed breaker", 4.0),
                new KeywordWeight("zebra crossing", 3.5),
                new KeywordWeight("flyover", 4.0),
                new KeywordWeight("bridge", 3.5),
                new KeywordWeight("junction", 3.0),
                new KeywordWeight("road repair", 4.0),
                new KeywordWeight("tar road", 3.5),
                new KeywordWeight("manhole cover missing", 5.0),
                new KeywordWeight("road", 2.5),
                new KeywordWeight("traffic", 2.5)
        ));

        // Sanitation Keywords
        DEPARTMENT_KEYWORDS.put(Department.SANITATION, Arrays.asList(
                new KeywordWeight("garbage", 5.0),
                new KeywordWeight("trash", 4.5),
                new KeywordWeight("waste", 4.0),
                new KeywordWeight("garbage dump", 5.0),
                new KeywordWeight("dumping", 4.5),
                new KeywordWeight("dustbin", 4.0),
                new KeywordWeight("overflowing bin", 4.5),
                new KeywordWeight("stench", 4.5),
                new KeywordWeight("foul smell", 4.5),
                new KeywordWeight("litter", 3.5),
                new KeywordWeight("sweeping", 3.5),
                new KeywordWeight("sanitation", 4.5),
                new KeywordWeight("debris", 3.5),
                new KeywordWeight("dead animal", 5.0),
                new KeywordWeight("public toilet", 4.5),
                new KeywordWeight("cleanliness", 3.0),
                new KeywordWeight("waste collection", 4.5),
                new KeywordWeight("segregation", 3.0),
                new KeywordWeight("rotting garbage", 5.0),
                new KeywordWeight("mosquito breeding", 4.5),
                new KeywordWeight("dumpyard", 4.5)
        ));

        // Public Transport Keywords
        DEPARTMENT_KEYWORDS.put(Department.PUBLIC_TRANSPORT, Arrays.asList(
                new KeywordWeight("bus", 4.0),
                new KeywordWeight("buses", 4.0),
                new KeywordWeight("metro", 4.5),
                new KeywordWeight("transit", 4.0),
                new KeywordWeight("bus stop", 4.5),
                new KeywordWeight("bus shelter", 4.0),
                new KeywordWeight("ticket machine", 4.0),
                new KeywordWeight("conductor", 4.0),
                new KeywordWeight("bus driver", 4.0),
                new KeywordWeight("bus route", 4.0),
                new KeywordWeight("delayed bus", 4.5),
                new KeywordWeight("metro station", 4.5),
                new KeywordWeight("turnstile", 4.0),
                new KeywordWeight("shuttle", 4.0),
                new KeywordWeight("feeder bus", 4.5),
                new KeywordWeight("overcrowded bus", 4.0),
                new KeywordWeight("reckless driver", 4.5),
                new KeywordWeight("commute", 3.0)
        ));

        // Priority rules
        CRITICAL_KEYWORDS.addAll(Arrays.asList(
                new KeywordWeight("fallen electricity pole", 6.0),
                new KeywordWeight("fallen pole", 5.5),
                new KeywordWeight("live wire", 6.0),
                new KeywordWeight("sparking", 5.0),
                new KeywordWeight("fire", 5.0),
                new KeywordWeight("explosion", 5.0),
                new KeywordWeight("current shock", 6.0),
                new KeywordWeight("electric shock", 6.0),
                new KeywordWeight("electrocution", 6.0),
                new KeywordWeight("collapsed", 5.0),
                new KeywordWeight("sinkhole", 5.0),
                new KeywordWeight("hazard", 4.5),
                new KeywordWeight("life threatening", 6.0),
                new KeywordWeight("fatal", 5.5),
                new KeywordWeight("emergency", 5.0),
                new KeywordWeight("immediate danger", 5.5),
                new KeywordWeight("toxic fumes", 5.0),
                new KeywordWeight("flooding inside homes", 5.0),
                new KeywordWeight("hospital road blocked", 5.0)
        ));

        HIGH_KEYWORDS.addAll(Arrays.asList(
                new KeywordWeight("three days", 4.5),
                new KeywordWeight("3 days", 4.5),
                new KeywordWeight("a week", 4.5),
                new KeywordWeight("1 week", 4.5),
                new KeywordWeight("one week", 4.5),
                new KeywordWeight("days without", 4.0),
                new KeywordWeight("no water supply", 4.5),
                new KeywordWeight("pipeline burst", 4.5),
                new KeywordWeight("pipe burst", 4.5),
                new KeywordWeight("overflowing sewage", 4.5),
                new KeywordWeight("garbage not collected", 4.5),
                new KeywordWeight("blackout", 4.0),
                new KeywordWeight("signal broken", 4.0),
                new KeywordWeight("traffic light not working", 4.0),
                new KeywordWeight("dead animal", 4.0),
                new KeywordWeight("contaminated", 4.0),
                new KeywordWeight("severe", 3.5),
                new KeywordWeight("major leak", 4.0),
                new KeywordWeight("deep pothole", 4.0),
                new KeywordWeight("school zone", 3.5),
                new KeywordWeight("elderly", 3.5)
        ));

        MEDIUM_KEYWORDS.addAll(Arrays.asList(
                new KeywordWeight("frequent delay", 3.0),
                new KeywordWeight("flickering", 3.0),
                new KeywordWeight("low pressure", 3.0),
                new KeywordWeight("streetlight off", 3.0),
                new KeywordWeight("street light not working", 3.0),
                new KeywordWeight("medium pothole", 3.0),
                new KeywordWeight("irregular", 3.0),
                new KeywordWeight("dustbin broken", 3.0),
                new KeywordWeight("cleaning required", 3.0),
                new KeywordWeight("bus delayed", 3.0),
                new KeywordWeight("footpath broken", 3.0)
        ));

        LOW_KEYWORDS.addAll(Arrays.asList(
                new KeywordWeight("cosmetic", 3.0),
                new KeywordWeight("paint", 3.0),
                new KeywordWeight("suggestion", 3.0),
                new KeywordWeight("request for new", 3.0),
                new KeywordWeight("tree branch", 2.5),
                new KeywordWeight("faded sign", 3.0),
                new KeywordWeight("minor query", 3.0),
                new KeywordWeight("information needed", 3.0)
        ));
    }

    public ClassificationResultDto classify(String title, String description) {
        String combined = ((title != null ? title : "") + " " + (description != null ? description : "")).toLowerCase();
        List<String> matchedKeywords = new ArrayList<>();

        // 1. Department Detection
        Map<Department, Double> deptScores = new EnumMap<>(Department.class);
        for (Department dept : Department.values()) {
            deptScores.put(dept, 0.0);
        }

        for (Map.Entry<Department, List<KeywordWeight>> entry : DEPARTMENT_KEYWORDS.entrySet()) {
            Department dept = entry.getKey();
            for (KeywordWeight kw : entry.getValue()) {
                if (combined.contains(kw.keyword)) {
                    deptScores.put(dept, deptScores.get(dept) + kw.weight);
                    if (!matchedKeywords.contains(kw.keyword)) {
                        matchedKeywords.add(kw.keyword);
                    }
                }
            }
        }

        Department detectedDept = Department.OTHER;
        double maxDeptScore = 0.0;
        for (Map.Entry<Department, Double> entry : deptScores.entrySet()) {
            if (entry.getValue() > maxDeptScore) {
                maxDeptScore = entry.getValue();
                detectedDept = entry.getKey();
            }
        }

        // 2. Priority Detection
        double criticalScore = calculateMatchScore(combined, CRITICAL_KEYWORDS, matchedKeywords);
        double highScore = calculateMatchScore(combined, HIGH_KEYWORDS, matchedKeywords);
        double mediumScore = calculateMatchScore(combined, MEDIUM_KEYWORDS, matchedKeywords);
        double lowScore = calculateMatchScore(combined, LOW_KEYWORDS, matchedKeywords);

        Priority detectedPriority;
        if (criticalScore >= 4.5) {
            detectedPriority = Priority.CRITICAL;
        } else if (highScore >= 3.5 || criticalScore > 0) {
            detectedPriority = Priority.HIGH;
        } else if (mediumScore >= 2.5) {
            detectedPriority = Priority.MEDIUM;
        } else if (lowScore >= 2.5) {
            detectedPriority = Priority.LOW;
        } else {
            // Default rule: If no explicit indicator, default to MEDIUM (or HIGH if water/electricity outage)
            if (combined.contains("no water") || combined.contains("blackout") || combined.contains("no power")) {
                detectedPriority = Priority.HIGH;
            } else {
                detectedPriority = Priority.MEDIUM;
            }
        }

        // 3. Sentiment Analysis
        int negativeHits = 0;
        int positiveHits = 0;
        for (String neg : NEGATIVE_SENTIMENT_KEYWORDS) {
            if (combined.contains(neg)) {
                negativeHits++;
                if (!matchedKeywords.contains(neg)) {
                    matchedKeywords.add(neg);
                }
            }
        }
        for (String pos : POSITIVE_SENTIMENT_KEYWORDS) {
            if (combined.contains(pos)) {
                positiveHits++;
                if (!matchedKeywords.contains(pos)) {
                    matchedKeywords.add(pos);
                }
            }
        }

        Sentiment detectedSentiment;
        if (negativeHits > positiveHits || detectedPriority == Priority.CRITICAL) {
            detectedSentiment = Sentiment.NEGATIVE;
        } else if (positiveHits > negativeHits) {
            detectedSentiment = Sentiment.POSITIVE;
        } else {
            detectedSentiment = Sentiment.NEUTRAL;
        }

        // 4. Category Suggestion
        String category = suggestCategory(detectedDept, combined);

        // 5. Confidence Score (0.75 - 0.99 based on keyword strength)
        double confidence = Math.min(0.98, Math.max(0.68, 0.65 + (maxDeptScore * 0.05) + (matchedKeywords.size() * 0.02)));
        if (maxDeptScore == 0) {
            confidence = 0.50; // default generic fallback
        }

        // 6. Reasoning Summary
        String reasoning = String.format("Auto-classified to %s (%s Priority) based on key signals: [%s]. Sentiment evaluated as %s.",
                detectedDept.getDisplayName(), detectedPriority.name(),
                String.join(", ", matchedKeywords.stream().limit(5).toList()),
                detectedSentiment.getLabel());

        return new ClassificationResultDto(
                detectedDept,
                detectedPriority,
                detectedSentiment,
                category,
                Math.round(confidence * 100.0) / 100.0,
                matchedKeywords,
                reasoning,
                detectedPriority.getSlaHours()
        );
    }

    private double calculateMatchScore(String text, List<KeywordWeight> keywordList, List<String> matchedKeywords) {
        double score = 0.0;
        for (KeywordWeight kw : keywordList) {
            if (text.contains(kw.keyword)) {
                score += kw.weight;
                if (!matchedKeywords.contains(kw.keyword)) {
                    matchedKeywords.add(kw.keyword);
                }
            }
        }
        return score;
    }

    private String suggestCategory(Department dept, String text) {
        switch (dept) {
            case WATER:
                if (text.contains("burst") || text.contains("leak")) return "Water Pipeline Leak / Burst";
                if (text.contains("supply") || text.contains("pressure")) return "Water Supply Disruption";
                if (text.contains("sewage") || text.contains("drain")) return "Drainage & Sewage Overflow";
                if (text.contains("contaminat") || text.contains("dirty")) return "Contaminated Water Quality";
                return "General Water Supply Issue";
            case ELECTRICITY:
                if (text.contains("wire") || text.contains("shock") || text.contains("pole")) return "Hazardous Live Wire / Pole Risk";
                if (text.contains("blackout") || text.contains("outage") || text.contains("power cut")) return "Grid Power Outage";
                if (text.contains("light") || text.contains("streetlight")) return "Street Lighting Malfunction";
                if (text.contains("transformer") || text.contains("spark")) return "Transformer Breakdown";
                return "Electricity Service Complaint";
            case ROADS:
                if (text.contains("pothole")) return "Pothole & Surface Damage";
                if (text.contains("signal") || text.contains("light")) return "Traffic Signal Failure";
                if (text.contains("footpath") || text.contains("divider")) return "Pedestrian / Divider Damage";
                if (text.contains("cave") || text.contains("sinkhole")) return "Major Road Subsidence";
                return "Road Maintenance Request";
            case SANITATION:
                if (text.contains("dump") || text.contains("overflow")) return "Illegal Garbage Dumping";
                if (text.contains("stench") || text.contains("rotting")) return "Foul Odor & Decaying Waste";
                if (text.contains("toilet")) return "Public Sanitation Facility";
                if (text.contains("dead animal")) return "Carcass Removal Required";
                return "Solid Waste Collection Delay";
            case PUBLIC_TRANSPORT:
                if (text.contains("bus stop") || text.contains("shelter")) return "Bus Shelter Maintenance";
                if (text.contains("driver") || text.contains("reckless")) return "Operator Rash Conduct";
                if (text.contains("metro") || text.contains("station")) return "Metro Transit Malfunction";
                return "Bus Transit Delay & Frequency";
            default:
                return "Municipal Civic Request";
        }
    }

    private static class KeywordWeight {
        final String keyword;
        final double weight;

        KeywordWeight(String keyword, double weight) {
            this.keyword = keyword.toLowerCase();
            this.weight = weight;
        }
    }
}
