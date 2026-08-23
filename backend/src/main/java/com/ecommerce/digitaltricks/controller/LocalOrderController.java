package com.ecommerce.digitaltricks.controller;

import com.ecommerce.digitaltricks.dto.LocalOrderRequest;
import com.ecommerce.digitaltricks.dto.LocalOrderResponse;
import com.ecommerce.digitaltricks.service.LocalOrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/checkout/orders")
public class LocalOrderController {

    private final LocalOrderService localOrderService;

    public LocalOrderController(LocalOrderService localOrderService) {
        this.localOrderService = localOrderService;
    }

    @PostMapping
    public ResponseEntity<LocalOrderResponse> create(@Valid @RequestBody LocalOrderRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(localOrderService.create(request));
    }
}
