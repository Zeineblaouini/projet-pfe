package com.example.demo.dto;

import jakarta.validation.constraints.NotBlank;

public record UpdateCandidatureStatutRequest(
	@NotBlank(message = "Le statut est obligatoire")
	String statut
) {
}
