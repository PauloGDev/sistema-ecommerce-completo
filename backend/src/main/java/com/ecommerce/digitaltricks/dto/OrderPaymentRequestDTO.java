package com.ecommerce.digitaltricks.dto;

import java.math.BigDecimal;
import java.util.List;

/**
 * DTO para receber os dados de pagamento do frontend
 * e montar o PaymentCreateRequest do Mercado Pago.
 */
public record OrderPaymentRequestDTO(

        // 🔹 Dados principais
        BigDecimal transactionAmount,
        String description,
        Integer installments,
        String paymentMethodId,
        String token,
        Boolean capture,
        Boolean binaryMode,
        String externalReference,
        Long pedidoId,
        String payerNome,
        String issuerId,
        String deviceId,

        // 🔹 Pagador
        PayerDTO payer,

        // 🔹 Itens do pedido
        List<ItemDTO> items,

        // 🔹 Envio (opcional)
        ShipmentDTO endereco

) {
    /**
     * DTO aninhado para o pagador
     */
    public record PayerDTO(
            String firstName,
            String lastName,
            String email,
            String entityType,
            String type,
            IdentificationDTO identification,
            PhoneDTO phone
    ) {
    }

    /**
     * DTO aninhado para o documento do pagador
     */
    public record IdentificationDTO(
            String type,
            String number
    ) {
    }

    /**
     * DTO aninhado para o telefone do pagador
     */
    public record PhoneDTO(
            String areaCode,
            String number
    ) {
    }

    /**
     * DTO aninhado para cada item do pedido
     */
    public record ItemDTO(
            String id,
            String title,
            String description,
            String pictureUrl,
            String categoryId,
            Integer quantity,
            BigDecimal unitPrice
    ) {
    }

    /**
     * DTO aninhado para informações de envio
     */
    public record ShipmentDTO(
            ReceiverAddressDTO receiverAddress
    ) {
    }

    /**
     * DTO para endereço de entrega
     */
    public record ReceiverAddressDTO(
            String cep,
            String estado,
            String cidade,
            String rua,
            String numero
    ) {
    }
}

