package com.example.demo.dto;

import java.time.LocalDate;

public record ConcoursResponse(
	Long id,
	String titre,
	String description,
	LocalDate dateLimite,
	boolean actif,
	int nombrePostes
) {
}
