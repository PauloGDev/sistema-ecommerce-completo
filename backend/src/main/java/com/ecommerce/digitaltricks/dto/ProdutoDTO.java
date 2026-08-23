package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;
import java.util.List;

public record ProdutoDTO(
        Long id,
        boolean ativo,
        String nome,
        String descricao,
        List<String> categorias,
        BigDecimal precoBase,
        Integer estoque,
        String slug,
        String imagemUrl,
        List<VariacaoDTO> variacoes,
        Integer pedidos,
        BigDecimal precoMinimo
) {}
