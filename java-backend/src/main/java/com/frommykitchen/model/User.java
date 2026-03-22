package com.frommykitchen.model;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.Accessors; // Import required for @Accessors

@Entity @Table(name = "users")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor 
@Builder
@Accessors(chain = true) // This ensures the builder methods can be chained properly
public class User {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @Column(unique = true, nullable = false) private String email;
  @Column(nullable = false) private String passwordHash;
  @Enumerated(EnumType.STRING) @Column(nullable = false) private Role role;
  private String displayName;
}
