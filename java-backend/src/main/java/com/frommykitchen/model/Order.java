package com.frommykitchen.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity @Table(name = "orders")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Order {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  @ManyToOne(fetch = FetchType.LAZY) private User customer;
  private String deliveryAddress;
  private String paymentMethod; // "CASH_ON_DELIVERY"
  private String status; // "PENDING", "CONFIRMED", "DELIVERED"
  private Integer totalCents;
  private LocalDateTime createdAt;
  
  @PrePersist
  protected void onCreate() {
    createdAt = LocalDateTime.now();
  }
}
