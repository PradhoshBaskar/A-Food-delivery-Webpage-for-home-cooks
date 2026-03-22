package com.frommykitchen.model;

import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "food_items")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class FoodItem {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @ManyToOne(fetch = FetchType.LAZY) private User owner;
  private String name;
  @Enumerated(EnumType.STRING) private Category category;
  private String imageUrl;
  private String description;
  private Integer priceCents;
  private Boolean available;
}
