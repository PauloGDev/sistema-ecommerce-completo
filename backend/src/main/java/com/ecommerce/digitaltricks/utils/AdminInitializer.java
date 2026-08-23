package com.ecommerce.digitaltricks.utils;

import com.ecommerce.digitaltricks.model.Usuario;
import com.ecommerce.digitaltricks.model.StatusUsuario;
import com.ecommerce.digitaltricks.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;
import java.util.Set;

@Configuration
@ConditionalOnProperty(name = "app.admin.enabled", havingValue = "true")
public class AdminInitializer {

    @Bean
    CommandLineRunner initAdminUser(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            String adminUsername = System.getenv().getOrDefault("APP_ADMIN_USERNAME", "admin-local");
            String adminEmail = System.getenv().getOrDefault("APP_ADMIN_EMAIL", "admin@localhost");
            String adminPassword = System.getenv("APP_ADMIN_PASSWORD");

            if (adminPassword == null || adminPassword.isBlank()) {
                System.out.println("Usuario admin nao criado: defina APP_ADMIN_PASSWORD para habilitar esse recurso.");
                return;
            }

            // Verifica se já existe um admin com esse username ou email
            Optional<Usuario> existingAdmin = usuarioRepository.findByUsername(adminUsername);
            Optional<Usuario> existingByEmail = usuarioRepository.findByEmail(adminEmail);

            if (existingAdmin.isEmpty() && existingByEmail.isEmpty()) {
                Usuario admin = new Usuario();
                admin.setUsername(adminUsername);
                admin.setNome("Administrador");
                admin.setEmail(adminEmail);
                admin.setPassword(passwordEncoder.encode(adminPassword));
                admin.setStatus(StatusUsuario.ATIVO);
                admin.setRoles(Set.of("ROLE_ADMIN", "ROLE_USER"));

                usuarioRepository.save(admin);
                System.out.println("Usuario ADMIN local criado com sucesso.");
            } else {
                System.out.println("ℹ️ Usuário ADMIN já existe. Nenhuma ação necessária.");
            }
        };
    }
}
