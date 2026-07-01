package com.homeease.gateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsWebFilter;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@SpringBootApplication
@EnableDiscoveryClient
public class GatewayApplication {

    public static void main(String[] args) {
        SpringApplication.run(GatewayApplication.class, args);
    }

    // VITAL FEATURE 1: Global CORS Configuration
    // Yeh kisi bhi frontend (React/Angular) ko aapki APIs call karne ki permission dega
    @Bean
    public CorsWebFilter corsWebFilter() {
        CorsConfiguration corsConfig = new CorsConfiguration();

        // "*" ka matlab hai abhi kisi bhi port/website se request aa sakti hai.
        // Production me isko Frontend ke URL se replace kar dete hain.
        corsConfig.setAllowedOrigins(List.of("*"));

        // Frontend ko kaun-kaun se operations karne ki permission hai
        corsConfig.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));

        // Security headers allow karne ke liye
        corsConfig.setAllowedHeaders(List.of("*"));

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        // Yeh rule saare routes (/**) par apply hoga
        source.registerCorsConfiguration("/**", corsConfig);

        return new CorsWebFilter(source);
    }
}