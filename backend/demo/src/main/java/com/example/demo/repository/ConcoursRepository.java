package com.example.demo.repository;

import com.example.demo.entity.Concours;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ConcoursRepository extends JpaRepository<Concours, Long> {

	List<Concours> findByActifTrueOrderByDateLimiteAsc();
}
