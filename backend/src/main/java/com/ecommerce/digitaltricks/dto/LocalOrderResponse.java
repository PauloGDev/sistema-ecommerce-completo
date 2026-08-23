package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record LocalOrderResponse(
        Long id,
        String orderNumber,
        LocalDateTime createdAt,
        String status,
        BigDecimal subtotal,
        BigDecimal shipping,
        BigDecimal total,
        List<LocalOrderItemResponse> items
) {}
