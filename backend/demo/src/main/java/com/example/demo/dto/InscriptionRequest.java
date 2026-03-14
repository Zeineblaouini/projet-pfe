package com.example.demo.dto;

import jakarta.validation.constraints.NotNull;

public record InscriptionRequest(
	@NotNull(message = "L'identifiant du concours est obligatoire")
	Long concoursId
) {
}
