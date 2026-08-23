package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;

public record DashboardSummaryResponse(
        long activeProducts,
        long totalOrders,
        BigDecimal revenue,
        BigDecimal averageTicket,
        int unitsInStock,
        long criticalStockProducts
) {}
