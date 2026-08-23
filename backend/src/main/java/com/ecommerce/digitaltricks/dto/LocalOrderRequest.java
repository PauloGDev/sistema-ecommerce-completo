package com.ecommerce.digitaltricks.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public record LocalOrderRequest(
        @NotEmpty List<@Valid LocalOrderItemRequest> items
) {}
