package com.example.demo.config;

import com.example.demo.entity.AppUser;
import com.example.demo.entity.UserRole;
import com.example.demo.repository.AppUserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class BootstrapDataConfig {

	@Bean
	public CommandLineRunner bootstrapUsers(
			AppUserRepository appUserRepository,
			PasswordEncoder passwordEncoder,
			@Value("${app.bootstrap.admin.username}") String adminUsername,
			@Value("${app.bootstrap.admin.email}") String adminEmail,
			@Value("${app.bootstrap.admin.password}") String adminPassword,
			@Value("${app.bootstrap.rh.username}") String rhUsername,
			@Value("${app.bootstrap.rh.email}") String rhEmail,
			@Value("${app.bootstrap.rh.password}") String rhPassword
	) {
		return args -> {
			createIfNotExists(appUserRepository, passwordEncoder, adminUsername, adminEmail, adminPassword, UserRole.ADMIN);
			createIfNotExists(appUserRepository, passwordEncoder, rhUsername, rhEmail, rhPassword, UserRole.RESPONSABLE_RH);
		};
	}

	private void createIfNotExists(
			AppUserRepository repository,
			PasswordEncoder passwordEncoder,
			String username,
			String email,
			String password,
			UserRole role
	) {
		if (repository.existsByUsernameIgnoreCase(username) || repository.existsByEmailIgnoreCase(email)) {
			return;
		}

		AppUser user = new AppUser();
		user.setUsername(username);
		user.setEmail(email);
		user.setPassword(passwordEncoder.encode(password));
		user.setRole(role);
		user.setEnabled(true);
		repository.save(user);
	}
}
