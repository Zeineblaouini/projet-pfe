package com.example.demo.controller;

import com.example.demo.dto.CandidatureResponse;
import com.example.demo.dto.UpdateCandidatureStatutRequest;
import com.example.demo.entity.AppUser;
import com.example.demo.entity.Candidature;
import com.example.demo.entity.CandidatureStatut;
import com.example.demo.repository.AppUserRepository;
import com.example.demo.repository.CandidatureRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;

import java.util.List;

@RestController
@RequestMapping("/api/candidatures")
public class CandidatureController {
	private final CandidatureRepository candidatureRepository;
	private final AppUserRepository appUserRepository;

	public CandidatureController(CandidatureRepository candidatureRepository, AppUserRepository appUserRepository) {
		this.candidatureRepository = candidatureRepository;
		this.appUserRepository = appUserRepository;
	}

	@GetMapping
	public ResponseEntity<List<CandidatureResponse>> listAll() {
		List<CandidatureResponse> response = candidatureRepository.findAllByOrderByDateDepotDesc()
				.stream()
				.map(this::toResponse)
				.toList();
		return ResponseEntity.ok(response);
	}

	@GetMapping("/me")
	public ResponseEntity<List<CandidatureResponse>> listMine(Authentication authentication) {
		AppUser currentUser = findCurrentUser(authentication);
		List<CandidatureResponse> response = candidatureRepository.findByCandidatIdOrderByDateDepotDesc(currentUser.getId())
				.stream()
				.map(this::toResponse)
				.toList();
		return ResponseEntity.ok(response);
	}

	@PutMapping("/{id}/statut")
	public ResponseEntity<CandidatureResponse> updateStatut(
			@PathVariable Long id,
			@Valid @RequestBody UpdateCandidatureStatutRequest request
	) {
		Candidature candidature = candidatureRepository.findById(id)
				.orElseThrow(() -> new IllegalArgumentException("Candidature introuvable"));

		CandidatureStatut statut;
		try {
			statut = CandidatureStatut.valueOf(request.statut().trim().toUpperCase());
		} catch (IllegalArgumentException ex) {
			throw new IllegalArgumentException("Statut invalide. Valeurs: EN_ATTENTE, VALIDEE, REJETEE");
		}

		candidature.setStatut(statut);
		Candidature updated = candidatureRepository.save(candidature);
		return ResponseEntity.ok(toResponse(updated));
	}

	private AppUser findCurrentUser(Authentication authentication) {
		String identifier = authentication.getName();
		return appUserRepository.findByUsernameIgnoreCase(identifier)
				.or(() -> appUserRepository.findByEmailIgnoreCase(identifier))
				.orElseThrow(() -> new IllegalArgumentException("Utilisateur introuvable"));
	}

	private CandidatureResponse toResponse(Candidature candidature) {
		return new CandidatureResponse(
				candidature.getId(),
				candidature.getConcours().getId(),
				candidature.getConcours().getTitre(),
				candidature.getCandidat().getId(),
				candidature.getCandidat().getUsername(),
				candidature.getCandidat().getEmail(),
				candidature.getStatut().name(),
				candidature.getDateDepot()
		);
	}
}
