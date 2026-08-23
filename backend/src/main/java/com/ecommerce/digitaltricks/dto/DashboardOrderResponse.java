package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record DashboardOrderResponse(
        Long id,
        String orderNumber,
        LocalDateTime createdAt,
        String status,
        BigDecimal total,
        int itemCount
) {}
