package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;

public record ItemPedidoDTO(
        Long produtoId,
        Long variacaoId,
        String nomeProduto,
        int quantidade,
        BigDecimal precoUnitario,
        String imagemUrl

) {}