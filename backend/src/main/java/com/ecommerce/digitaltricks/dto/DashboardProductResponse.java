package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;
import java.util.List;

public record DashboardProductResponse(
        Long id,
        String name,
        String imageUrl,
        List<String> categories,
        int stock,
        int orders,
        BigDecimal minimumPrice,
        boolean active,
        boolean criticalStock
) {}
