package com.ecommerce.digitaltricks.controller;

import com.ecommerce.digitaltricks.dto.CarrinhoDTO;
import com.ecommerce.digitaltricks.model.Carrinho;
import com.ecommerce.digitaltricks.model.Produto;
import com.ecommerce.digitaltricks.model.Usuario;
import com.ecommerce.digitaltricks.model.Variacao;
import com.ecommerce.digitaltricks.repository.ProdutoRepository;
import com.ecommerce.digitaltricks.repository.UsuarioRepository;
import com.ecommerce.digitaltricks.repository.VariacaoRepository;
import com.ecommerce.digitaltricks.service.CarrinhoMapper;
import com.ecommerce.digitaltricks.service.CarrinhoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/carrinho")
public class CarrinhoController {

    private final CarrinhoService carrinhoService;
    private final CarrinhoMapper carrinhoMapper;
    private final VariacaoRepository variacaoRepository;
    private final ProdutoRepository produtoRepository;
    private final UsuarioRepository usuarioRepository;

    public CarrinhoController(CarrinhoService carrinhoService,
                              CarrinhoMapper carrinhoMapper,
                              VariacaoRepository variacaoRepository,
                              ProdutoRepository produtoRepository,
                              UsuarioRepository usuarioRepository) {
        this.carrinhoService = carrinhoService;
        this.carrinhoMapper = carrinhoMapper;
        this.variacaoRepository = variacaoRepository;
        this.produtoRepository = produtoRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @GetMapping
    public ResponseEntity<CarrinhoDTO> getCarrinho(Authentication authentication) {
        return ResponseEntity.ok(toDTO(carrinhoService.buscarCarrinho(currentUserId(authentication))));
    }

    @PostMapping("/adicionar")
    public ResponseEntity<CarrinhoDTO> adicionarItem(@RequestBody AdicionarCarrinhoRequest request,
                                                     Authentication authentication) {
        if (request.quantidade() <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A quantidade deve ser maior que zero.");
        }

        Produto produto = produtoRepository.findById(request.produtoId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Produto nao encontrado"));

        if (request.variacaoId() != null) {
            Variacao variacao = variacaoRepository.findById(request.variacaoId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Variacao nao encontrada"));
            if (variacao.getProduto() == null || !variacao.getProduto().getId().equals(produto.getId())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A variacao nao pertence ao produto.");
            }
            if (variacao.getEstoque() == null || variacao.getEstoque() < request.quantidade()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Estoque insuficiente para a variacao.");
            }
        } else if (produto.getEstoque() == null || produto.getEstoque() < request.quantidade()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Estoque insuficiente para o produto.");
        }

        Carrinho carrinho = carrinhoService.adicionarItem(
                currentUserId(authentication), request.produtoId(), request.variacaoId(), request.quantidade());
        return ResponseEntity.ok(toDTO(carrinho));
    }

    @PostMapping("/diminuir")
    public ResponseEntity<CarrinhoDTO> diminuirItem(@RequestParam Long produtoId,
                                                    Authentication authentication) {
        return ResponseEntity.ok(toDTO(carrinhoService.diminuirItem(currentUserId(authentication), produtoId)));
    }

    @PostMapping("/aumentar")
    public ResponseEntity<CarrinhoDTO> aumentarItem(@RequestParam Long produtoId,
                                                    Authentication authentication) {
        return ResponseEntity.ok(toDTO(carrinhoService.aumentarItem(currentUserId(authentication), produtoId)));
    }

    @PostMapping("/limpar")
    public ResponseEntity<CarrinhoDTO> limparCarrinho(Authentication authentication) {
        return ResponseEntity.ok(toDTO(carrinhoService.limparCarrinho(currentUserId(authentication))));
    }

    @DeleteMapping("/remover/{produtoId}")
    public ResponseEntity<CarrinhoDTO> removerItem(@PathVariable Long produtoId,
                                                   Authentication authentication) {
        return ResponseEntity.ok(toDTO(carrinhoService.removerItem(currentUserId(authentication), produtoId)));
    }

    private Long currentUserId(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Usuario nao autenticado");
        }
        Usuario usuario = usuarioRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Usuario nao encontrado"));
        return usuario.getId();
    }

    private CarrinhoDTO toDTO(Carrinho carrinho) {
        return carrinhoMapper.toDTO(carrinho);
    }

    public record AdicionarCarrinhoRequest(Long produtoId, Long variacaoId, int quantidade) {}
}
