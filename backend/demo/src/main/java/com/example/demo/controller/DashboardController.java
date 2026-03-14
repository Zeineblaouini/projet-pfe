package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboards")
public class DashboardController {

	@GetMapping
	public ResponseEntity<Map<String, String>> gererDashboards() {
		return ResponseEntity.ok(Map.of("message", "Gestion des dashboards (RESPONSABLE_RH)"));
	}
}
