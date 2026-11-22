package com.civicflow;

import com.civicflow.dto.ClassificationResultDto;
import com.civicflow.entity.enums.Department;
import com.civicflow.entity.enums.Priority;
import com.civicflow.service.ClassificationEngine;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class CivicFlowApplicationTests {

    @Autowired
    private ClassificationEngine classificationEngine;

    @Test
    void contextLoads() {
        assertNotNull(classificationEngine);
    }

    @Test
    void testWaterHighClassification() {
        ClassificationResultDto result = classificationEngine.classify(
                "Water supply outage",
                "There has been no water supply for three days in our building complex."
        );
        assertEquals(Department.WATER, result.getDepartment());
        assertEquals(Priority.HIGH, result.getPriority());
        assertTrue(result.getMatchedKeywords().stream().anyMatch(k -> k.contains("water") || k.contains("three days")));
    }

    @Test
    void testElectricityCriticalClassification() {
        ClassificationResultDto result = classificationEngine.classify(
                "Emergency near school",
                "A fallen electricity pole with live wire sparking after heavy rain."
        );
        assertEquals(Department.ELECTRICITY, result.getDepartment());
        assertEquals(Priority.CRITICAL, result.getPriority());
        assertTrue(result.getMatchedKeywords().stream().anyMatch(k -> k.contains("fallen") || k.contains("live wire") || k.contains("spark")));
    }

    @Test
    void testSanitationHighClassification() {
        ClassificationResultDto result = classificationEngine.classify(
                "Waste pile near park",
                "Garbage not collected for a week causing awful stench and disease."
        );
        assertEquals(Department.SANITATION, result.getDepartment());
        assertEquals(Priority.HIGH, result.getPriority());
    }
}
