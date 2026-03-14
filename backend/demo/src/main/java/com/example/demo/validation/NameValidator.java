package com.example.demo.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class NameValidator implements ConstraintValidator<ValidName, String> {

	@Override
	public boolean isValid(String value, ConstraintValidatorContext context) {
		if (value == null || value.isBlank()) {
			return true; // @NotBlank gère la validation de présence
		}

		// Vérifier format: uniquement lettres (avec accents), espaces et tirets
		String namePattern = "^[a-zA-ZÀ-ÿ\\s-]+$";
		if (!value.matches(namePattern)) {
			return false;
		}

		// Vérifier qu'il n'y a pas de chiffres
		if (value.matches(".*\\d.*")) {
			return false;
		}

		// Vérifier qu'il n'y a pas de caractères spéciaux (sauf espaces et tirets)
		if (value.matches(".*[^a-zA-ZÀ-ÿ\\s-].*")) {
			return false;
		}

		return true;
	}
}
