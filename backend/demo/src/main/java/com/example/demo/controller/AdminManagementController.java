package com.example.demo.controller;

import com.example.demo.dto.CreateAdminRequest;
import com.example.demo.dto.UpdateAdminStatusRequest;
import com.example.demo.dto.UserProfileResponse;
import com.example.demo.entity.AppUser;
import com.example.demo.entity.UserRole;
import com.example.demo.repository.AppUserRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admins")
public class AdminManagementController {

	private final AppUserRepository appUserRepository;
	private final PasswordEncoder passwordEncoder;

	public AdminManagementController(AppUserRepository appUserRepository, PasswordEncoder passwordEncoder) {
		this.appUserRepository = appUserRepository;
		this.passwordEncoder = passwordEncoder;
	}

	@GetMapping
	@Transactional(readOnly = true)
	public ResponseEntity<List<UserProfileResponse>> listAdmins() {
		List<UserProfileResponse> admins = appUserRepository.findByRoleOrderByCreatedAtDesc(UserRole.ADMIN)
				.stream()
				.map(this::toProfile)
				.toList();
		return ResponseEntity.ok(admins);
	}

	@PostMapping
	@Transactional
	public ResponseEntity<UserProfileResponse> createAdmin(@Valid @RequestBody CreateAdminRequest request) {
		String normalizedUsername = request.username().trim();
		String normalizedEmail = request.email().trim().toLowerCase();

		if (appUserRepository.existsByUsernameIgnoreCase(normalizedUsername)) {
			throw new IllegalArgumentException("Ce nom d'utilisateur existe déjà");
		}
		if (appUserRepository.existsByEmailIgnoreCase(normalizedEmail)) {
			throw new IllegalArgumentException("Cet email existe déjà");
		}

		AppUser admin = new AppUser();
		admin.setNom(request.nom().trim());
		admin.setPrenom(request.prenom().trim());
		admin.setUsername(normalizedUsername);
		admin.setEmail(normalizedEmail);
		admin.setPassword(passwordEncoder.encode(request.password()));
		admin.setRole(UserRole.ADMIN);
		admin.setEnabled(true);

		appUserRepository.save(admin);
		return ResponseEntity.ok(toProfile(admin));
	}

	@PutMapping("/{id}/status")
	@Transactional
	public ResponseEntity<UserProfileResponse> updateAdminStatus(
			@PathVariable Long id,
			@Valid @RequestBody UpdateAdminStatusRequest request
	) {
		AppUser admin = appUserRepository.findById(id)
				.orElseThrow(() -> new IllegalArgumentException("Admin introuvable"));

		if (admin.getRole() != UserRole.ADMIN) {
			throw new IllegalArgumentException("Utilisateur cible n'est pas un admin");
		}

		admin.setEnabled(request.enabled());
		appUserRepository.save(admin);
		return ResponseEntity.ok(toProfile(admin));
	}

	@DeleteMapping("/{id}")
	@Transactional
	public ResponseEntity<Map<String, String>> deleteAdmin(@PathVariable Long id) {
		AppUser admin = appUserRepository.findById(id)
				.orElseThrow(() -> new IllegalArgumentException("Admin introuvable"));

		if (admin.getRole() != UserRole.ADMIN) {
			throw new IllegalArgumentException("Utilisateur cible n'est pas un admin");
		}

		appUserRepository.delete(admin);
		return ResponseEntity.ok(Map.of("message", "Admin supprimé avec succès"));
	}

	private UserProfileResponse toProfile(AppUser user) {
		return new UserProfileResponse(
				user.getId(),
				user.getNom(),
				user.getPrenom(),
				user.getUsername(),
				user.getEmail(),
				user.getRole().name(),
				user.isEnabled()
		);
	}
}
