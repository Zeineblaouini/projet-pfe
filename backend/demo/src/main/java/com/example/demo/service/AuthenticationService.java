package com.example.demo.service;

import com.example.demo.dto.LoginRequest;
import com.example.demo.dto.RegisterRequest;
import com.example.demo.dto.UserProfileResponse;
import com.example.demo.entity.AppUser;
import com.example.demo.entity.UserRole;
import com.example.demo.repository.AppUserRepository;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthenticationService {

	private final AppUserRepository appUserRepository;
	private final PasswordEncoder passwordEncoder;

	public AuthenticationService(AppUserRepository appUserRepository, PasswordEncoder passwordEncoder) {
		this.appUserRepository = appUserRepository;
		this.passwordEncoder = passwordEncoder;
	}

	@Transactional
	public UserProfileResponse register(RegisterRequest request) {
		String normalizedUsername = request.username().trim();
		String normalizedEmail = request.email().trim().toLowerCase();

		if (appUserRepository.existsByUsernameIgnoreCase(normalizedUsername)) {
			throw new IllegalArgumentException("Ce nom d'utilisateur existe déjà");
		}
		if (appUserRepository.existsByEmailIgnoreCase(normalizedEmail)) {
			throw new IllegalArgumentException("Cet email existe déjà");
		}

		AppUser user = new AppUser();
		user.setNom(request.nom().trim());
		user.setPrenom(request.prenom().trim());
		user.setUsername(normalizedUsername);
		user.setEmail(normalizedEmail);
		user.setPassword(passwordEncoder.encode(request.password()));
		user.setRole(UserRole.UTILISATEUR);
		user.setEnabled(true);

		appUserRepository.save(user);
		return toProfile(user);
	}

	@Transactional(readOnly = true)
	public UserProfileResponse login(LoginRequest request) {
		String normalizedIdentifier = request.identifier().trim().toLowerCase();
		AppUser user = appUserRepository.findByUsernameIgnoreCase(normalizedIdentifier)
				.or(() -> appUserRepository.findByEmailIgnoreCase(normalizedIdentifier))
				.orElseThrow(() -> new BadCredentialsException("Identifiants invalides"));

		if (!user.isEnabled()) {
			throw new BadCredentialsException("Compte désactivé");
		}

		if (!passwordEncoder.matches(request.password(), user.getPassword())) {
			throw new BadCredentialsException("Identifiants invalides");
		}

		return toProfile(user);
	}

	@Transactional(readOnly = true)
	public UserProfileResponse getProfile(String username) {
		AppUser user = appUserRepository.findByUsernameIgnoreCase(username)
				.orElseThrow(() -> new BadCredentialsException("Utilisateur introuvable"));
		return toProfile(user);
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
