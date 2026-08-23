package com.ecommerce.digitaltricks;

import com.ecommerce.digitaltricks.model.Produto;
import com.ecommerce.digitaltricks.model.Variacao;
import com.ecommerce.digitaltricks.repository.PedidoRepository;
import com.ecommerce.digitaltricks.repository.ProdutoRepository;
import com.ecommerce.digitaltricks.repository.VariacaoRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class LocalOrderControllerIntegrationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ProdutoRepository produtoRepository;

    @Autowired
    private VariacaoRepository variacaoRepository;

    @Autowired
    private PedidoRepository pedidoRepository;

    @Test
    void criaPedidoComPrecoDoBancoEDescontaEstoque() throws Exception {
        Produto product = produtoRepository.findBySlug("dior-sauvage-edp").orElseThrow();
        Variacao variation = product.getVariacoes().stream()
                .filter(item -> item.getNome().equals("2 mL"))
                .findFirst()
                .orElseThrow();
        int initialStock = variation.getEstoque();

        String payload = """
                {
                  "items": [
                    {"productId": %d, "variationId": %d, "quantity": 2}
                  ]
                }
                """.formatted(product.getId(), variation.getId());

        mockMvc.perform(post("/api/checkout/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.orderNumber").isNotEmpty())
                .andExpect(jsonPath("$.subtotal").value(60.0))
                .andExpect(jsonPath("$.shipping").value(15.0))
                .andExpect(jsonPath("$.total").value(75.0))
                .andExpect(jsonPath("$.status").value("RECEBIDO"));

        assertThat(variacaoRepository.findById(variation.getId()).orElseThrow().getEstoque())
                .isEqualTo(initialStock - 2);
        assertThat(pedidoRepository.count()).isEqualTo(1);
    }

    @Test
    void aplicaFreteGratisUsandoTotalCalculadoNoServidor() throws Exception {
        Produto product = produtoRepository.findBySlug("bleu-de-chanel-edp").orElseThrow();
        Variacao variation = product.getVariacoes().stream()
                .filter(item -> item.getNome().equals("10 mL"))
                .findFirst()
                .orElseThrow();

        String payload = """
                {"items":[{"productId":%d,"variationId":%d,"quantity":2}]}
                """.formatted(product.getId(), variation.getId());

        mockMvc.perform(post("/api/checkout/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.subtotal").value(334.0))
                .andExpect(jsonPath("$.shipping").value(0.0))
                .andExpect(jsonPath("$.total").value(334.0));
    }

    @Test
    void rejeitaQuantidadeAcimaDoLimite() throws Exception {
        mockMvc.perform(post("/api/checkout/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"items":[{"productId":1,"variationId":1,"quantity":11}]}
                                """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").isNotEmpty());
    }

    @Test
    void dashboardConsolidaCatalogoEPedidos() throws Exception {
        Produto product = produtoRepository.findBySlug("dior-sauvage-edp").orElseThrow();
        Variacao variation = product.getVariacoes().stream()
                .filter(item -> item.getNome().equals("2 mL"))
                .findFirst()
                .orElseThrow();

        mockMvc.perform(post("/api/checkout/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"items":[{"productId":%d,"variationId":%d,"quantity":1}]}
                                """.formatted(product.getId(), variation.getId())))
                .andExpect(status().isCreated());

        mockMvc.perform(get("/api/dashboard"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.summary.activeProducts").value(9))
                .andExpect(jsonPath("$.summary.totalOrders").value(1))
                .andExpect(jsonPath("$.summary.revenue").value(45.0))
                .andExpect(jsonPath("$.products.length()").value(9))
                .andExpect(jsonPath("$.recentOrders[0].orderNumber").isNotEmpty());
    }
}
