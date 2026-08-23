package com.ecommerce.digitaltricks.dto;

import java.util.List;

public record DashboardResponse(
        DashboardSummaryResponse summary,
        List<DashboardProductResponse> products,
        List<DashboardOrderResponse> recentOrders
) {}
