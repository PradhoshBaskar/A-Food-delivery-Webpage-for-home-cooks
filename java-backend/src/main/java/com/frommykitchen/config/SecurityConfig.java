package com.frommykitchen.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;

@Configuration
public class SecurityConfig {

  @Bean
  public BCryptPasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
  }

  @Bean
  public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration configuration = new CorsConfiguration();
    // Allow the Next.js dev frontend running on localhost:3000
    configuration.setAllowedOrigins(List.of("http://localhost:3000"));
    configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
    configuration.setAllowCredentials(true);
    configuration.setAllowedHeaders(List.of("Authorization", "Cache-Control", "Content-Type", "X-XSRF-TOKEN"));
    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", configuration);
    return source;
  }

  @Bean
  public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http
      .authorizeHttpRequests(auth -> auth
        .requestMatchers("/", "/login", "/logout", "/css/**", "/js/**", "/logo.svg", "/images/**", "/actuator/**").permitAll()
        .requestMatchers("/cook/**").hasAnyRole("COOK", "ADMIN") // admin behaves as cook too
        .requestMatchers("/api/cook/**").hasAnyRole("COOK", "ADMIN")
        .anyRequest().authenticated()
      )
      .formLogin(form -> form
        .loginPage("/login")
        .loginProcessingUrl("/perform_login")
        .defaultSuccessUrl("/post-login", true)
        .failureUrl("/login?error=true")
        .permitAll()
      )
      .logout(logout -> logout
        .logoutUrl("/perform_logout")
        .logoutSuccessUrl("/")
        .deleteCookies("JSESSIONID")
      )
  // Enable CORS so the Next.js frontend (running on localhost:3000) can send credentials
  // and the custom X-XSRF-TOKEN header. The CorsConfigurationSource bean below
  // allows the SPA origin and credentials.
      .cors(cors -> cors.configurationSource(corsConfigurationSource()))
      // For API endpoints return 401 when unauthenticated instead of redirecting to login page
      .exceptionHandling(ex -> ex
        .defaultAuthenticationEntryPointFor(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED), new AntPathRequestMatcher("/api/**"))
      )
  // Use a cookie-based CSRF token repository so the frontend JavaScript can read the CSRF token
  // from the cookie and send it back in the X-XSRF-TOKEN header. This is a safe pattern for SPA.
  .csrf(csrf -> csrf.csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse()));

    return http.build();
  }
}
