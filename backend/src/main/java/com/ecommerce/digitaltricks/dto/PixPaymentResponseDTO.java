package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;

public record PixPaymentResponseDTO(
        Long paymentId,
        BigDecimal amount,
        String status,
        String qrCode,
        String qrCodeBase64,
        String ticketUrl
) {}
