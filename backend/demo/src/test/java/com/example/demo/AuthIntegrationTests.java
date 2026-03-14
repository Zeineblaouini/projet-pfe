package com.example.demo;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.context.WebApplicationContext;

import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.setup.MockMvcBuilders.webAppContextSetup;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.httpBasic;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
class AuthIntegrationTests {

	private MockMvc mockMvc;

	@Autowired
	private WebApplicationContext webApplicationContext;

	@BeforeEach
	void setUp() {
		this.mockMvc = webAppContextSetup(webApplicationContext)
				.apply(springSecurity())
				.build();
	}

	@Test
	void utilisateurPeutSInscrireMaisNePeutPasGererAdmins() throws Exception {
		String uniqueSuffix = String.valueOf(System.nanoTime());
		String username = "user" + uniqueSuffix;
		String registerBody = """
				{
				  "username": "user%s",
				  "email": "user%s@test.tn",
				  "password": "User@12345"
				}
				""".formatted(uniqueSuffix, uniqueSuffix);

		mockMvc.perform(post("/api/auth/register")
						.contentType(MediaType.APPLICATION_JSON)
						.content(registerBody))
				.andExpect(status().isOk());

		mockMvc.perform(post("/api/auth/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "identifier": "%s",
								  "password": "User@12345"
								}
								""".formatted(username)))
				.andExpect(status().isOk());

		mockMvc.perform(post("/api/inscriptions")
						.with(httpBasic(username, "User@12345")))
				.andExpect(status().isOk());

		mockMvc.perform(get("/api/admins")
						.with(httpBasic(username, "User@12345")))
				.andExpect(status().isForbidden());
	}

	@Test
	void adminPeutGererCandidaturesMaisPasAdmins() throws Exception {
		mockMvc.perform(post("/api/auth/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "identifier": "admin",
								  "password": "Admin@1234"
								}
								"""))
				.andExpect(status().isOk());

		mockMvc.perform(get("/api/candidatures")
						.with(httpBasic("admin", "Admin@1234")))
				.andExpect(status().isOk());

		mockMvc.perform(get("/api/admins")
						.with(httpBasic("admin", "Admin@1234")))
				.andExpect(status().isForbidden());
	}

	@Test
	void responsableRhPeutGererAdminsMaisPasCandidatures() throws Exception {
		mockMvc.perform(post("/api/auth/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{
								  "identifier": "rhmanager",
								  "password": "Rh@12345"
								}
								"""))
				.andExpect(status().isOk());

		mockMvc.perform(get("/api/admins")
						.with(httpBasic("rhmanager", "Rh@12345")))
				.andExpect(status().isOk());

		mockMvc.perform(get("/api/candidatures")
						.with(httpBasic("rhmanager", "Rh@12345")))
				.andExpect(status().isForbidden());
	}
}
