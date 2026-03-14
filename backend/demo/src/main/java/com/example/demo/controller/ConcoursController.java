package com.example.demo.controller;

import com.example.demo.dto.ConcoursRequest;
import com.example.demo.dto.ConcoursResponse;
import com.example.demo.entity.Concours;
import com.example.demo.repository.ConcoursRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Comparator;
import java.util.List;

@RestController
@RequestMapping("/api/concours")
public class ConcoursController {

	private final ConcoursRepository concoursRepository;

	public ConcoursController(ConcoursRepository concoursRepository) {
		this.concoursRepository = concoursRepository;
	}

	@GetMapping
	public ResponseEntity<List<ConcoursResponse>> listConcours() {
		List<ConcoursResponse> response = concoursRepository.findAll()
				.stream()
				.sorted(Comparator.comparing(Concours::getDateLimite))
				.map(this::toResponse)
				.toList();
		return ResponseEntity.ok(response);
	}

	@PostMapping
	public ResponseEntity<ConcoursResponse> createConcours(@Valid @RequestBody ConcoursRequest request) {
		Concours concours = new Concours();
		applyRequestToEntity(request, concours);

		Concours saved = concoursRepository.save(concours);
		return ResponseEntity.status(HttpStatus.CREATED).body(toResponse(saved));
	}

	@PutMapping("/{id}")
	public ResponseEntity<ConcoursResponse> updateConcours(@PathVariable Long id, @Valid @RequestBody ConcoursRequest request) {
		Concours concours = concoursRepository.findById(id)
				.orElseThrow(() -> new IllegalArgumentException("Concours introuvable"));

		applyRequestToEntity(request, concours);
		Concours updated = concoursRepository.save(concours);
		return ResponseEntity.ok(toResponse(updated));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteConcours(@PathVariable Long id) {
		if (!concoursRepository.existsById(id)) {
			throw new IllegalArgumentException("Concours introuvable");
		}
		concoursRepository.deleteById(id);
		return ResponseEntity.noContent().build();
	}

	private void applyRequestToEntity(ConcoursRequest request, Concours concours) {
		concours.setTitre(request.titre().trim());
		concours.setDescription(request.description().trim());
		concours.setDateLimite(request.dateLimite());
		concours.setActif(Boolean.TRUE.equals(request.actif()));
		concours.setNombrePostes(request.nombrePostes());
	}

	private ConcoursResponse toResponse(Concours concours) {
		return new ConcoursResponse(
				concours.getId(),
				concours.getTitre(),
				concours.getDescription(),
				concours.getDateLimite(),
				concours.isActif(),
				concours.getNombrePostes()
		);
	}
}
