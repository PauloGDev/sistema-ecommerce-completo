package com.ecommerce.digitaltricks.service;

import com.ecommerce.digitaltricks.dto.LocalOrderItemRequest;
import com.ecommerce.digitaltricks.dto.LocalOrderItemResponse;
import com.ecommerce.digitaltricks.dto.LocalOrderRequest;
import com.ecommerce.digitaltricks.dto.LocalOrderResponse;
import com.ecommerce.digitaltricks.model.ItemPedido;
import com.ecommerce.digitaltricks.model.Pedido;
import com.ecommerce.digitaltricks.model.Produto;
import com.ecommerce.digitaltricks.model.Variacao;
import com.ecommerce.digitaltricks.repository.PedidoRepository;
import com.ecommerce.digitaltricks.repository.ProdutoRepository;
import com.ecommerce.digitaltricks.repository.VariacaoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class LocalOrderService {

    private static final BigDecimal FREE_SHIPPING_AT = new BigDecimal("250.00");
    private static final BigDecimal SHIPPING_PRICE = new BigDecimal("15.00");

    private final ProdutoRepository produtoRepository;
    private final VariacaoRepository variacaoRepository;
    private final PedidoRepository pedidoRepository;

    public LocalOrderService(ProdutoRepository produtoRepository,
                             VariacaoRepository variacaoRepository,
                             PedidoRepository pedidoRepository) {
        this.produtoRepository = produtoRepository;
        this.variacaoRepository = variacaoRepository;
        this.pedidoRepository = pedidoRepository;
    }

    @Transactional
    public LocalOrderResponse create(LocalOrderRequest request) {
        List<ItemPedido> orderItems = new ArrayList<>();
        List<LocalOrderItemResponse> responseItems = new ArrayList<>();
        BigDecimal subtotal = BigDecimal.ZERO;

        for (LocalOrderItemRequest requestedItem : request.items()) {
            Produto product = produtoRepository.findById(requestedItem.productId())
                    .filter(Produto::isAtivo)
                    .orElseThrow(() -> new IllegalArgumentException("Produto indisponível."));

            Variacao variation = resolveVariation(product, requestedItem.variationId());
            int quantity = requestedItem.quantity();
            BigDecimal unitPrice;
            String variationName;

            if (variation != null) {
                int stock = variation.getEstoque() == null ? 0 : variation.getEstoque();
                if (stock < quantity) {
                    throw new IllegalArgumentException("Estoque insuficiente para " + product.getNome() + ".");
                }
                variation.setEstoque(stock - quantity);
                unitPrice = variation.getPreco();
                variationName = variation.getNome();
                variacaoRepository.save(variation);
            } else {
                int stock = product.getEstoque() == null ? 0 : product.getEstoque();
                if (stock < quantity) {
                    throw new IllegalArgumentException("Estoque insuficiente para " + product.getNome() + ".");
                }
                product.setEstoque(stock - quantity);
                unitPrice = product.getPrecoBase();
                variationName = "Único";
            }

            if (unitPrice == null || unitPrice.compareTo(BigDecimal.ZERO) <= 0) {
                throw new IllegalArgumentException("Preço indisponível para " + product.getNome() + ".");
            }

            BigDecimal itemTotal = unitPrice.multiply(BigDecimal.valueOf(quantity));
            subtotal = subtotal.add(itemTotal);

            ItemPedido orderItem = new ItemPedido(
                    product,
                    product.getNome() + (variation != null ? " - " + variationName : ""),
                    quantity,
                    unitPrice,
                    product.getImagemUrl()
            );
            orderItem.setVariacao(variation);
            orderItems.add(orderItem);

            responseItems.add(new LocalOrderItemResponse(
                    product.getId(),
                    variation != null ? variation.getId() : null,
                    product.getNome(),
                    variationName,
                    quantity,
                    unitPrice,
                    itemTotal
            ));

            product.setPedidos(product.getPedidos() + quantity);
            produtoRepository.save(product);
        }

        BigDecimal shipping = subtotal.compareTo(FREE_SHIPPING_AT) >= 0
                ? BigDecimal.ZERO
                : SHIPPING_PRICE;
        BigDecimal total = subtotal.add(shipping);

        Pedido order = new Pedido();
        order.setData(LocalDateTime.now());
        order.setItens(orderItems);
        order.setStatus("RECEBIDO");
        order.setTotal(total);
        order.setServicoFrete("Entrega padrão");
        order.setValorFrete(shipping.doubleValue());
        order.setTipoPagamento("LOCAL");

        Pedido saved = pedidoRepository.save(order);
        return new LocalOrderResponse(
                saved.getId(),
                "SUB-%06d".formatted(saved.getId()),
                saved.getData(),
                saved.getStatus(),
                subtotal,
                shipping,
                total,
                responseItems
        );
    }

    private Variacao resolveVariation(Produto product, Long variationId) {
        if (product.getVariacoes() == null || product.getVariacoes().isEmpty()) {
            if (variationId != null) {
                throw new IllegalArgumentException("Variação inválida para o produto selecionado.");
            }
            return null;
        }

        if (variationId == null) {
            throw new IllegalArgumentException("Selecione uma variação para " + product.getNome() + ".");
        }

        Variacao variation = variacaoRepository.findById(variationId)
                .orElseThrow(() -> new IllegalArgumentException("Variação indisponível."));
        if (variation.getProduto() == null || !variation.getProduto().getId().equals(product.getId())) {
            throw new IllegalArgumentException("Variação inválida para o produto selecionado.");
        }
        return variation;
    }
}
