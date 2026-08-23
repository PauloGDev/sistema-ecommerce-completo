package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;

public record LocalOrderItemResponse(
        Long productId,
        Long variationId,
        String name,
        String variation,
        Integer quantity,
        BigDecimal unitPrice,
        BigDecimal total
) {}
