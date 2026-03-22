package com.frommykitchen.model;

import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "order_items")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class OrderItem {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @ManyToOne(fetch = FetchType.LAZY) private Order order;
  @ManyToOne(fetch = FetchType.LAZY) private FoodItem foodItem;
  private Integer quantity;
  private Integer priceCents;
}
