package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;

public record ItemPedidoRequestDTO(
        Long produtoId,
        String nomeProduto,
        Integer quantidade,
        BigDecimal precoUnitario,
        Long variacaoId
) {}