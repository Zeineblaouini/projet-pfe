package com.example.demo.controller;

import com.example.demo.dto.CandidatureResponse;
import com.example.demo.dto.InscriptionRequest;
import com.example.demo.entity.AppUser;
import com.example.demo.entity.Candidature;
import com.example.demo.entity.CandidatureStatut;
import com.example.demo.entity.Concours;
import com.example.demo.repository.AppUserRepository;
import com.example.demo.repository.CandidatureRepository;
import com.example.demo.repository.ConcoursRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/inscriptions")
public class InscriptionController {
	private final CandidatureRepository candidatureRepository;
	private final ConcoursRepository concoursRepository;
	private final AppUserRepository appUserRepository;

	public InscriptionController(
			CandidatureRepository candidatureRepository,
			ConcoursRepository concoursRepository,
			AppUserRepository appUserRepository
	) {
		this.candidatureRepository = candidatureRepository;
		this.concoursRepository = concoursRepository;
		this.appUserRepository = appUserRepository;
	}

	@PostMapping
	public ResponseEntity<CandidatureResponse> inscrireConcours(
			@Valid @RequestBody InscriptionRequest request,
			Authentication authentication
	) {
		AppUser candidat = findCurrentUser(authentication);
		Concours concours = concoursRepository.findById(request.concoursId())
				.orElseThrow(() -> new IllegalArgumentException("Concours introuvable"));

		if (!concours.isActif()) {
			throw new IllegalArgumentException("Ce concours n'est pas actif");
		}

		if (candidatureRepository.existsByCandidatIdAndConcoursId(candidat.getId(), concours.getId())) {
			throw new IllegalArgumentException("Vous êtes déjà inscrit à ce concours");
		}

		Candidature candidature = new Candidature();
		candidature.setCandidat(candidat);
		candidature.setConcours(concours);
		candidature.setStatut(CandidatureStatut.EN_ATTENTE);

		Candidature saved = candidatureRepository.save(candidature);
		return ResponseEntity.status(HttpStatus.CREATED).body(toResponse(saved));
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
