package com.example.demo.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "candidatures")
public class Candidature {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(fetch = FetchType.EAGER, optional = false)
	@JoinColumn(name = "candidat_id", nullable = false)
	private AppUser candidat;

	@ManyToOne(fetch = FetchType.EAGER, optional = false)
	@JoinColumn(name = "concours_id", nullable = false)
	private Concours concours;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 20)
	private CandidatureStatut statut = CandidatureStatut.EN_ATTENTE;

	@Column(nullable = false, updatable = false)
	private Instant dateDepot;

	@PrePersist
	void onCreate() {
		if (dateDepot == null) {
			dateDepot = Instant.now();
		}
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public AppUser getCandidat() {
		return candidat;
	}

	public void setCandidat(AppUser candidat) {
		this.candidat = candidat;
	}

	public Concours getConcours() {
		return concours;
	}

	public void setConcours(Concours concours) {
		this.concours = concours;
	}

	public CandidatureStatut getStatut() {
		return statut;
	}

	public void setStatut(CandidatureStatut statut) {
		this.statut = statut;
	}

	public Instant getDateDepot() {
		return dateDepot;
	}
}
