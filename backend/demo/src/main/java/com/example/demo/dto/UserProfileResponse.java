package com.example.demo.dto;

public record UserProfileResponse(
	Long id,
	String nom,
	String prenom,
	String username,
	String email,
	String role,
	boolean enabled
) {
}
