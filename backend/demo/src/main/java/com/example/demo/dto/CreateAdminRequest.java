package com.example.demo.dto;

import com.example.demo.validation.ValidName;
import com.example.demo.validation.ValidPassword;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CreateAdminRequest(
	@NotBlank(message = "Le nom est obligatoire")
	@Size(min = 2, max = 50, message = "Le nom doit contenir entre 2 et 50 caractères")
	@ValidName(message = "Le nom doit contenir uniquement des lettres, espaces et tirets")
	String nom,

	@NotBlank(message = "Le prénom est obligatoire")
	@Size(min = 2, max = 50, message = "Le prénom doit contenir entre 2 et 50 caractères")
	@ValidName(message = "Le prénom doit contenir uniquement des lettres, espaces et tirets")
	String prenom,

	@NotBlank(message = "Le nom d'utilisateur est obligatoire")
	@Size(min = 4, max = 60, message = "Le nom d'utilisateur doit contenir entre 4 et 60 caractères")
	String username,

	@NotBlank(message = "L'email est obligatoire")
	@Email(message = "Format d'email invalide")
	@Size(max = 100, message = "L'email ne doit pas dépasser 100 caractères")
	@Pattern(regexp = "^\\S+$", message = "L'email ne doit pas contenir d'espaces")
	String email,

	@NotBlank(message = "Le mot de passe est obligatoire")
	@Size(min = 8, max = 30, message = "Le mot de passe doit contenir entre 8 et 30 caractères")
	@ValidPassword
	String password
) {
}
