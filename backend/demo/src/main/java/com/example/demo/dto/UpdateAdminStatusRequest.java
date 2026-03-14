package com.example.demo.dto;

import jakarta.validation.constraints.NotNull;

public record UpdateAdminStatusRequest(
	@NotNull(message = "Le statut enabled est obligatoire")
	Boolean enabled
) {
}
