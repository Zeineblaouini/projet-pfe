package com.example.demo.security;

import com.example.demo.entity.AppUser;
import com.example.demo.repository.AppUserRepository;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class AppUserDetailsService implements UserDetailsService {

	private final AppUserRepository appUserRepository;

	public AppUserDetailsService(AppUserRepository appUserRepository) {
		this.appUserRepository = appUserRepository;
	}

	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		String normalizedUsername = username.trim().toLowerCase();
		AppUser appUser = appUserRepository.findByUsernameIgnoreCase(normalizedUsername)
				.or(() -> appUserRepository.findByEmailIgnoreCase(normalizedUsername))
				.orElseThrow(() -> new UsernameNotFoundException("Utilisateur introuvable: " + username));

		return User.builder()
				.username(appUser.getUsername())
				.password(appUser.getPassword())
				.roles(appUser.getRole().name())
				.disabled(!appUser.isEnabled())
				.build();
	}
}
