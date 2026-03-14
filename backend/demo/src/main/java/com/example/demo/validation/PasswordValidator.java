package com.example.demo.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class PasswordValidator implements ConstraintValidator<ValidPassword, String> {

	@Override
	public boolean isValid(String value, ConstraintValidatorContext context) {
		if (value == null || value.isBlank()) {
			return true; // @NotBlank gère la validation de présence
		}

		// Vérifier présence d'une majuscule
		if (!value.matches(".*[A-Z].*")) {
			context.disableDefaultConstraintViolation();
			context.buildConstraintViolationWithTemplate("Le mot de passe doit contenir au moins une lettre majuscule")
				.addConstraintViolation();
			return false;
		}

		// Vérifier présence d'une minuscule
		if (!value.matches(".*[a-z].*")) {
			context.disableDefaultConstraintViolation();
			context.buildConstraintViolationWithTemplate("Le mot de passe doit contenir au moins une lettre minuscule")
				.addConstraintViolation();
			return false;
		}

		// Vérifier présence d'un chiffre
		if (!value.matches(".*\\d.*")) {
			context.disableDefaultConstraintViolation();
			context.buildConstraintViolationWithTemplate("Le mot de passe doit contenir au moins un chiffre")
				.addConstraintViolation();
			return false;
		}

		// Vérifier présence d'un caractère spécial
		if (!value.matches(".*[!@#$%^&*(),.?\":{}|<>_\\-+=\\[\\]\\\\;'/`~].*")) {
			context.disableDefaultConstraintViolation();
			context.buildConstraintViolationWithTemplate("Le mot de passe doit contenir au moins un caractère spécial")
				.addConstraintViolation();
			return false;
		}

		// Vérifier absence d'espaces
		if (value.contains(" ")) {
			context.disableDefaultConstraintViolation();
			context.buildConstraintViolationWithTemplate("Le mot de passe ne doit pas contenir d'espaces")
				.addConstraintViolation();
			return false;
		}

		return true;
	}
}
