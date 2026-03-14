package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/ia")
public class AiConfigController {

	@PostMapping("/configurer")
	public ResponseEntity<Map<String, String>> configurerModeleIA() {
		return ResponseEntity.ok(Map.of("message", "Configuration du modèle IA appliquée"));
	}
}
