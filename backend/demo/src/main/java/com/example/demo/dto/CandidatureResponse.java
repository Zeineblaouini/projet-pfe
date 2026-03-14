package com.example.demo.dto;

import java.time.Instant;

public record CandidatureResponse(
	Long id,
	Long concoursId,
	String concoursTitre,
	Long candidatId,
	String candidatUsername,
	String candidatEmail,
	String statut,
	Instant dateDepot
) {
}
