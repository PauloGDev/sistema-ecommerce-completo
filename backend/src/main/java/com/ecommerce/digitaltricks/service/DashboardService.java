package com.ecommerce.digitaltricks.service;

import com.ecommerce.digitaltricks.dto.DashboardOrderResponse;
import com.ecommerce.digitaltricks.dto.DashboardProductResponse;
import com.ecommerce.digitaltricks.dto.DashboardResponse;
import com.ecommerce.digitaltricks.dto.DashboardSummaryResponse;
import com.ecommerce.digitaltricks.model.Pedido;
import com.ecommerce.digitaltricks.model.Produto;
import com.ecommerce.digitaltricks.repository.PedidoRepository;
import com.ecommerce.digitaltricks.repository.ProdutoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Comparator;
import java.util.List;

@Service
public class DashboardService {

    private static final int CRITICAL_STOCK_THRESHOLD = 5;

    private final ProdutoRepository produtoRepository;
    private final PedidoRepository pedidoRepository;

    public DashboardService(ProdutoRepository produtoRepository, PedidoRepository pedidoRepository) {
        this.produtoRepository = produtoRepository;
        this.pedidoRepository = pedidoRepository;
    }

    @Transactional(readOnly = true)
    public DashboardResponse getDashboard() {
        List<Produto> products = produtoRepository.findAll();
        List<Pedido> orders = pedidoRepository.findAll();

        List<DashboardProductResponse> productResponses = products.stream()
                .sorted(Comparator.comparingInt(Produto::getPedidos).reversed())
                .map(product -> {
                    int stock = totalStock(product);
                    return new DashboardProductResponse(
                            product.getId(),
                            product.getNome(),
                            product.getImagemUrl(),
                            product.getCategorias().stream().map(category -> category.getNome()).sorted().toList(),
                            stock,
                            product.getPedidos(),
                            product.getPrecoMinimo(),
                            product.isAtivo(),
                            stock <= CRITICAL_STOCK_THRESHOLD
                    );
                })
                .toList();

        BigDecimal revenue = orders.stream()
                .map(Pedido::getTotal)
                .filter(total -> total != null)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal averageTicket = orders.isEmpty()
                ? BigDecimal.ZERO
                : revenue.divide(BigDecimal.valueOf(orders.size()), 2, RoundingMode.HALF_UP);

        DashboardSummaryResponse summary = new DashboardSummaryResponse(
                products.stream().filter(Produto::isAtivo).count(),
                orders.size(),
                revenue,
                averageTicket,
                productResponses.stream().mapToInt(DashboardProductResponse::stock).sum(),
                productResponses.stream().filter(DashboardProductResponse::criticalStock).count()
        );

        List<DashboardOrderResponse> recentOrders = orders.stream()
                .sorted(Comparator.comparing(Pedido::getData).reversed())
                .map(this::toOrderResponse)
                .toList();

        return new DashboardResponse(summary, productResponses, recentOrders);
    }

    private int totalStock(Produto product) {
        if (product.getVariacoes() != null && !product.getVariacoes().isEmpty()) {
            return product.getVariacoes().stream()
                    .mapToInt(variation -> variation.getEstoque() == null ? 0 : variation.getEstoque())
                    .sum();
        }
        return product.getEstoque() == null ? 0 : product.getEstoque();
    }

    private DashboardOrderResponse toOrderResponse(Pedido order) {
        int itemCount = order.getItens().stream().mapToInt(item -> item.getQuantidade()).sum();
        return new DashboardOrderResponse(
                order.getId(),
                "SUB-%06d".formatted(order.getId()),
                order.getData(),
                order.getStatus(),
                order.getTotal(),
                itemCount
        );
    }
}
