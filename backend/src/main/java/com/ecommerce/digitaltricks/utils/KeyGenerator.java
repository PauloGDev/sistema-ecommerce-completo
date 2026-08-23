package com.ecommerce.digitaltricks.utils;

import io.jsonwebtoken.io.Encoders;

import java.security.SecureRandom;

public class KeyGenerator {
    public static void main(String[] args) {
        byte[] key = new byte[32];
        new SecureRandom().nextBytes(key);
        String base64Key = Encoders.BASE64.encode(key);
        System.out.println("Sua chave segura: " + base64Key);
    }
}
