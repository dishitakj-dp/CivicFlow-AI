package com.civicflow.service;

import com.civicflow.dto.DashboardStatsResponse;
import com.civicflow.dto.DepartmentStatsResponse;

import java.util.List;

public interface DashboardService {
    DashboardStatsResponse getDashboardStats();
    List<DepartmentStatsResponse> getDepartmentStats();
}
