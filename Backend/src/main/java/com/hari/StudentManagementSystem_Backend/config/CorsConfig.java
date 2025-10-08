package com.hari.StudentManagementSystem_Backend.config;


	import org.springframework.beans.factory.annotation.Value;
	import org.springframework.context.annotation.Bean;
	import org.springframework.context.annotation.Configuration;
	import org.springframework.web.servlet.config.annotation.CorsRegistry;
	import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

	@Configuration
	public class CorsConfig {
		@Value("${cors.allowed.origins}")
		private String corsAllowedOrigins;

		@Bean
		public WebMvcConfigurer corsConfigurer() {
			// Split comma-separated origins into an array
			String[] allowedOrigins = corsAllowedOrigins.split("\s*,\s*");

			return new WebMvcConfigurer() {
				@Override
				public void addCorsMappings(CorsRegistry registry) {
					registry.addMapping("/**")
							.allowedOrigins(allowedOrigins)
							.allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
							.allowedHeaders("*")
							.allowCredentials(true);
				}
			};
		}
	}


