package com.example.demo.repository;

import com.example.demo.entity.Candidature;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CandidatureRepository extends JpaRepository<Candidature, Long> {

	boolean existsByCandidatIdAndConcoursId(Long candidatId, Long concoursId);

	List<Candidature> findByCandidatIdOrderByDateDepotDesc(Long candidatId);

	List<Candidature> findAllByOrderByDateDepotDesc();
}
