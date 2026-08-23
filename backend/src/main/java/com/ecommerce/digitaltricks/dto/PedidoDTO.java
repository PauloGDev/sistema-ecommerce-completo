package com.ecommerce.digitaltricks.dto;

import com.ecommerce.digitaltricks.model.Usuario;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record PedidoDTO(
        Long id,
        LocalDateTime data,
        BigDecimal total,
        String status,
        EnderecoDTO enderecoEntrega,
        List<ItemPedidoDTO> itens,
        String nomeCompleto,
        String cpf,
        String telefone,
        String email,
        Usuario usuario,
        String linkRastreio,
        String servicoFrete,
        Double valorFrete,
        String prazoFrete
) {}

