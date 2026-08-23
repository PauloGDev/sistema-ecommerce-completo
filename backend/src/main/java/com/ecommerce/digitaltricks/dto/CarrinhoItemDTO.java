package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;

public record CarrinhoItemDTO(
        Long produtoId,
        String nomeProduto,
        BigDecimal precoUnitario,
        Integer quantidade,
        BigDecimal subtotal,
        String imagemUrl
) {}
