package com.ecommerce.digitaltricks;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ProdutoControllerIntegrationTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void catalogoPublicoRetornaProdutosSemeados() throws Exception {
        mockMvc.perform(get("/api/produtos").param("size", "100"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalProdutos").value(9))
                .andExpect(jsonPath("$.produtos[0].slug").isNotEmpty())
                .andExpect(jsonPath("$.produtos[0].variacoes").isArray());
    }

    @Test
    void alteracaoDeProdutoExigeAutenticacaoAdministrativa() throws Exception {
        mockMvc.perform(delete("/api/produtos/1"))
                .andExpect(status().isForbidden());
    }
}
