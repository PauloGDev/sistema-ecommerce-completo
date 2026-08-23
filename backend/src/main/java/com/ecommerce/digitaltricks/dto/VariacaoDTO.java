package com.ecommerce.digitaltricks.dto;

import com.ecommerce.digitaltricks.model.Variacao;

import java.math.BigDecimal;

public record VariacaoDTO(Long id, String nome, BigDecimal preco, Integer estoque) {
    public Variacao toEntity() {
        Variacao v = new Variacao();
        v.setId(id);
        v.setNome(nome);
        v.setPreco(preco);
        v.setEstoque(estoque);
        return v;
    }
}
