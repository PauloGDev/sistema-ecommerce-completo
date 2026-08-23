package com.ecommerce.digitaltricks.model;

public class PagamentoRequest {
    private Long pedidoId;
    private String token;
    private String paymentMethodId;
    private int parcelas;
    private String deviceId;

    public PagamentoRequest(Long pedido, String token, String paymentMethodId, int parcelas) {
        this.pedidoId = pedido;
        this.token = token;
        this.paymentMethodId = paymentMethodId;
        this.parcelas = parcelas;
    }

    public Long getPedidoId() {
        return pedidoId;
    }

    public void setPedido(Long pedido) {
        this.pedidoId = pedido;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getPaymentMethodId() {
        return paymentMethodId;
    }

    public void setPaymentMethodId(String paymentMethodId) {
        this.paymentMethodId = paymentMethodId;
    }

    public int getParcelas() {
        return parcelas;
    }

    public void setParcelas(int parcelas) {
        this.parcelas = parcelas;
    }

    public String getDeviceId() {
        return deviceId;
    }

    public void setDeviceId(String deviceId) {
        this.deviceId = deviceId;
    }
}