package com.frommykitchen.service;

import com.frommykitchen.model.User;
import com.frommykitchen.repo.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.security.core.userdetails.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service @RequiredArgsConstructor
public class UserService {
  private final UserRepository users;
  private final BCryptPasswordEncoder encoder;

  @Bean
  public UserDetailsService userDetailsService() {
    // FIX: Correctly mapping JPA User entity to Spring Security's UserDetails.
    // The previous code was incorrectly calling a non-existent User.withUsername() on the JPA entity.
    return username -> users.findByEmail(username)
      .map(u -> org.springframework.security.core.userdetails.User.builder()
        .username(u.getEmail())
        .password(u.getPasswordHash())
        .roles(u.getRole().name())
        .build())
      .orElseThrow(() -> new UsernameNotFoundException("User not found"));
  }
  
  // FIX: Added the missing getByEmail method
  public User getByEmail(String email) {
    return users.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
  }

  public Optional<User> findByEmail(String email) {
      return users.findByEmail(email);
  }

  public boolean emailExists(String email) { return users.findByEmail(email).isPresent(); }

  public User save(User u) { return users.save(u); }

  public String hash(String raw) { return encoder.encode(raw); }
}
