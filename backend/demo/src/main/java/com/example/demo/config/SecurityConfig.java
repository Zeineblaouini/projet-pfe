package com.example.demo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

	@Bean
	public SecurityFilterChain securityFilterChain(
			HttpSecurity http,
			DaoAuthenticationProvider daoAuthenticationProvider
	) throws Exception {
		http
				.cors(Customizer.withDefaults())
				.csrf(csrf -> csrf.disable())
				.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
				.httpBasic(Customizer.withDefaults())
				.authenticationProvider(daoAuthenticationProvider)
				.authorizeHttpRequests(auth -> auth
						.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
						.requestMatchers(
								"/api/auth/login",
								"/api/auth/register",
								"/error",
								"/actuator/health",
								"/h2-console/**"
						).permitAll()
						.requestMatchers(HttpMethod.GET, "/api/concours/**")
								.hasAnyRole("UTILISATEUR", "ADMIN", "RESPONSABLE_RH")
						.requestMatchers(HttpMethod.POST, "/api/inscriptions/**")
								.hasRole("UTILISATEUR")
						.requestMatchers(HttpMethod.GET, "/api/candidatures/me")
								.hasRole("UTILISATEUR")
						.requestMatchers(HttpMethod.GET, "/api/candidatures/**")
								.hasRole("ADMIN")
						.requestMatchers(HttpMethod.PUT, "/api/candidatures/**")
								.hasRole("ADMIN")
						.requestMatchers(HttpMethod.POST, "/api/concours/**")
								.hasRole("RESPONSABLE_RH")
						.requestMatchers(HttpMethod.PUT, "/api/concours/**")
								.hasAnyRole("ADMIN", "RESPONSABLE_RH")
						.requestMatchers(HttpMethod.DELETE, "/api/concours/**")
								.hasRole("RESPONSABLE_RH")
						.requestMatchers("/api/ia/**")
								.hasRole("ADMIN")
						.requestMatchers("/api/dashboards/**", "/api/admins/**")
								.hasRole("RESPONSABLE_RH")
						.anyRequest().authenticated()
				)
				.headers(headers -> headers.frameOptions(frameOptions -> frameOptions.disable()));

		return http.build();
	}

	@Bean
	public CorsConfigurationSource corsConfigurationSource() {
		CorsConfiguration configuration = new CorsConfiguration();
		configuration.setAllowedOrigins(List.of("http://localhost:4200"));
		configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
		configuration.setAllowedHeaders(List.of("*"));
		configuration.setExposedHeaders(List.of("Authorization"));
		configuration.setAllowCredentials(true);

		UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
		source.registerCorsConfiguration("/**", configuration);
		return source;
	}

	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}

	@Bean
	public DaoAuthenticationProvider daoAuthenticationProvider(
			UserDetailsService userDetailsService,
			PasswordEncoder passwordEncoder
	) {
		DaoAuthenticationProvider provider = new DaoAuthenticationProvider(userDetailsService);
		provider.setPasswordEncoder(passwordEncoder);
		return provider;
	}

	@Bean
	public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration)
			throws Exception {
		return authenticationConfiguration.getAuthenticationManager();
	}
}
