package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;
import java.util.List;

public record PedidoRequestDTO(
        Long enderecoId,
        List<ItemPedidoRequestDTO> itens,
        BigDecimal total,
        FreteDTO frete,
        String nomeCompleto,
        String cpf,
        String telefone,
        String email
) {}


