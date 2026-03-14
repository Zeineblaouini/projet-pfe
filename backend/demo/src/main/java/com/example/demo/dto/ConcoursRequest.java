package com.example.demo.dto;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record ConcoursRequest(
	@NotBlank(message = "Le titre du concours est obligatoire")
	@Size(max = 120, message = "Le titre ne doit pas dépasser 120 caractères")
	String titre,

	@NotBlank(message = "La description est obligatoire")
	@Size(max = 500, message = "La description ne doit pas dépasser 500 caractères")
	String description,

	@NotNull(message = "La date limite est obligatoire")
	@FutureOrPresent(message = "La date limite doit être aujourd'hui ou dans le futur")
	LocalDate dateLimite,

	@NotNull(message = "Le statut actif est obligatoire")
	Boolean actif,

	@NotNull(message = "Le nombre de postes est obligatoire")
	@Min(value = 1, message = "Le nombre de postes doit être supérieur ou égal à 1")
	Integer nombrePostes
) {
}
