package com.frommykitchen.model;

import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "cart_items")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CartItem {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @ManyToOne(fetch = FetchType.LAZY) private User user;
  @ManyToOne(fetch = FetchType.LAZY) private FoodItem foodItem;
  private Integer quantity;
}
