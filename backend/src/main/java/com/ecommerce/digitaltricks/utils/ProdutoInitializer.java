package com.ecommerce.digitaltricks.utils;

import com.ecommerce.digitaltricks.model.Categoria;
import com.ecommerce.digitaltricks.model.Produto;
import com.ecommerce.digitaltricks.model.Variacao;
import com.ecommerce.digitaltricks.repository.CategoriaRepository;
import com.ecommerce.digitaltricks.repository.ProdutoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;

@Configuration
public class ProdutoInitializer {

    @Bean
    CommandLineRunner initLocalCatalog(ProdutoRepository produtoRepository,
                                      CategoriaRepository categoriaRepository) {
        return args -> {
            if (produtoRepository.count() > 0) {
                return;
            }

            Categoria masculino = categoriaRepository.save(new Categoria("Masculino"));
            Categoria feminino = categoriaRepository.save(new Categoria("Feminino"));
            Categoria arabe = categoriaRepository.save(new Categoria("Árabe"));
            Categoria unissex = categoriaRepository.save(new Categoria("Unissex"));

            produtoRepository.saveAll(List.of(
                    produto("Bleu de Chanel EDP", "bleu-de-chanel-edp", "Amadeirado aromático, elegante e versátil para qualquer ocasião.", "/products/bleu.svg", 32, List.of(masculino), variacoes("37.00", "87.00", "167.00")),
                    produto("Versace Eros EDP", "versace-eros-edp", "Fragrância vibrante com notas frescas, doces e amadeiradas.", "/products/eros.svg", 27, List.of(masculino), variacoes("24.00", "47.00", "91.00")),
                    produto("Dior Sauvage EDP", "dior-sauvage-edp", "Notas cítricas e amadeiradas em uma composição intensa e marcante.", "/products/sauvage.svg", 41, List.of(masculino), variacoes("30.00", "72.00", "140.00")),
                    produto("Acqua di Gio", "acqua-di-gio", "Um clássico fresco e aquático, perfeito para dias quentes.", "/products/acqua.svg", 18, List.of(masculino), variacoes("22.00", "50.00", "88.00")),
                    produto("Jean Paul Gaultier Le Male", "jean-paul-gaultier-le-male", "Aromático oriental com personalidade, lavanda e notas adocicadas.", "/products/le-male.svg", 24, List.of(masculino), variacoes("22.00", "48.00", "95.00")),
                    produto("Paco Rabanne 1 Million", "paco-rabanne-1-million", "Uma fragrância intensa, envolvente e reconhecida pelo toque especiado.", "/products/million.svg", 35, List.of(masculino), variacoes("22.00", "50.00", "97.00")),
                    produto("Lattafa Yara", "lattafa-yara", "Perfume árabe cremoso e frutado, com assinatura delicada e moderna.", "/products/yara.svg", 29, List.of(feminino, arabe), variacoes("18.00", "39.00", "72.00")),
                    produto("Maison Alhambra Kismet", "maison-alhambra-kismet", "Composição oriental quente, sofisticada e confortável.", "/products/kismet.svg", 16, List.of(arabe, unissex), variacoes("20.00", "44.00", "80.00")),
                    produto("Narciso Rodriguez For Her", "narciso-rodriguez-for-her", "Floral almiscarado elegante, limpo e de excelente presença.", "/products/narciso.svg", 21, List.of(feminino), variacoes("27.00", "61.00", "116.00"))
            ));

            System.out.println("Catálogo local carregado com " + produtoRepository.count() + " produtos.");
        };
    }

    private Produto produto(String nome, String slug, String descricao, String imagem,
                            int pedidos, List<Categoria> categorias, List<Variacao> variacoes) {
        Produto produto = new Produto();
        produto.setNome(nome);
        produto.setSlug(slug);
        produto.setDescricao(descricao);
        produto.setImagemUrl(imagem);
        produto.setPedidos(pedidos);
        produto.setAtivo(true);
        produto.setCategorias(categorias);
        variacoes.forEach(variacao -> {
            variacao.setProduto(produto);
            produto.getVariacoes().add(variacao);
        });
        produto.atualizarPrecoMinimo();
        return produto;
    }

    private List<Variacao> variacoes(String preco2ml, String preco5ml, String preco10ml) {
        return Arrays.asList(
                new Variacao("2 mL", new BigDecimal(preco2ml), 25, null),
                new Variacao("5 mL", new BigDecimal(preco5ml), 18, null),
                new Variacao("10 mL", new BigDecimal(preco10ml), 12, null)
        );
    }
}
