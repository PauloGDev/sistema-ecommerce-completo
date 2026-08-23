package com.ecommerce.digitaltricks.model;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Pedido {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime data = LocalDateTime.now();

    private String mercadoPagoPreferenceId;

    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "pedido_id")
    private List<ItemPedido> itens = new ArrayList<>();

    @ManyToOne
    @JoinColumn(name = "endereco_id")
    private Endereco enderecoEntrega;

    private BigDecimal total;

    private String status = "PENDENTE";
    private String nomeCompleto;
    private String telefone;
    private String email;
    private String cpf;
    private String stripeSessionId;
    private String linkRastreio;
    private String servicoFrete;
    private Double valorFrete;
    private String prazoFrete;
    private String tipoPagamento;

    public Pedido() {}

    public Pedido(LocalDateTime data, Usuario usuario, List<ItemPedido> itens, Endereco enderecoEntrega,
                  BigDecimal total, String status, String nomeCompleto, String telefone, String email) {
        this.data = data;
        this.usuario = usuario;
        this.itens = itens;
        this.enderecoEntrega = enderecoEntrega;
        this.total = total;
        this.status = status;
        this.nomeCompleto = nomeCompleto;
        this.telefone = telefone;
        this.email = email;
    }

    public String getLinkRastreio() { return linkRastreio; }
    public void setLinkRastreio(String linkRastreio) { this.linkRastreio = linkRastreio; }

    @Column(name = "mercado_pago_order_id")
    private String mercadoPagoOrderId;

    // Getters e setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public LocalDateTime getData() { return data; }
    public void setData(LocalDateTime data) { this.data = data; }

    public Usuario getUsuario() { return usuario; }
    public void setUsuario(Usuario usuario) { this.usuario = usuario; }

    public List<ItemPedido> getItens() { return itens; }
    public void setItens(List<ItemPedido> itens) { this.itens = itens; }

    public Endereco getEnderecoEntrega() { return enderecoEntrega; }
    public void setEnderecoEntrega(Endereco enderecoEntrega) { this.enderecoEntrega = enderecoEntrega; }

    public BigDecimal getTotal() { return total; }
    public void setTotal(BigDecimal total) { this.total = total; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getNomeCompleto() { return nomeCompleto; }
    public void setNomeCompleto(String nomeCompleto) { this.nomeCompleto = nomeCompleto; }

    public String getTelefone() { return telefone; }
    public void setTelefone(String telefone) { this.telefone = telefone; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getCpf() { return cpf; }
    public void setCpf(String cpf) { this.cpf = cpf; }

    public String getStripeSessionId() { return stripeSessionId; }
    public void setStripeSessionId(String stripeSessionId) { this.stripeSessionId = stripeSessionId; }

    public String getServicoFrete() { return servicoFrete; }
    public void setServicoFrete(String servicoFrete) { this.servicoFrete = servicoFrete; }

    public Double getValorFrete() { return valorFrete; }
    public void setValorFrete(Double valorFrete) { this.valorFrete = valorFrete; }

    public String getPrazoFrete() { return prazoFrete; }
    public void setPrazoFrete(String prazoFrete) { this.prazoFrete = prazoFrete; }

    public String getTipoPagamento() {
        return tipoPagamento;
    }

    public void setTipoPagamento(String tipoPagamento) {
        this.tipoPagamento = tipoPagamento;
    }

    public String getMercadoPagoPreferenceId() {
        return mercadoPagoPreferenceId;
    }

    public void setMercadoPagoPreferenceId(String mercadoPagoPreferenceId) {
        this.mercadoPagoPreferenceId = mercadoPagoPreferenceId;
    }

    public String getMercadoPagoOrderId() {
        return mercadoPagoOrderId;
    }

    public void setMercadoPagoOrderId(String mercadoPagoOrderId) {
        this.mercadoPagoOrderId = mercadoPagoOrderId;
    }
}
