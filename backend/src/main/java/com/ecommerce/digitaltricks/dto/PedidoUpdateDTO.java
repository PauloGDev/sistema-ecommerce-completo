package com.ecommerce.digitaltricks.dto;

import com.ecommerce.digitaltricks.model.Endereco;
import com.ecommerce.digitaltricks.model.ItemPedido;

import java.math.BigDecimal;
import java.util.List;

public record PedidoUpdateDTO(
        BigDecimal total,
        String status,
        Long enderecoId,
        String nomeCompleto,
        String cpf,
        String telefone,
        String email,
        String linkRastreio
) {}

