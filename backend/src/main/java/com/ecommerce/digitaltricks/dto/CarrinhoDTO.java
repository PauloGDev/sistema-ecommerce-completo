package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;
import java.util.List;

public record CarrinhoDTO(Long id, List<CarrinhoItemDTO> itens, BigDecimal total) {}

