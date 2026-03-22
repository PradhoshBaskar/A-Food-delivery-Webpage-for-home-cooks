package com.frommykitchen.service;

import com.frommykitchen.model.*;
import com.frommykitchen.repo.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service @RequiredArgsConstructor
public class OrderService {
  private final OrderRepository orderRepo;
  private final OrderItemRepository orderItemRepo;
  private final CartService cartService;

  public Order createOrder(User customer, String address, String paymentMethod) {
    List<CartItem> cartItems = cartService.getCart(customer);
    if (cartItems.isEmpty()) throw new IllegalArgumentException("Cart is empty");
    
    Integer total = cartService.getTotal(customer);
    Order order = Order.builder()
      .customer(customer)
      .deliveryAddress(address)
      .paymentMethod(paymentMethod)
      .status("PENDING")
      .totalCents(total)
      .build();
    order = orderRepo.save(order);
    
    for (CartItem ci : cartItems) {
      orderItemRepo.save(OrderItem.builder()
        .order(order)
        .foodItem(ci.getFoodItem())
        .quantity(ci.getQuantity())
        .priceCents(ci.getFoodItem().getPriceCents())
        .build());
    }
    
    cartService.clearCart(customer);
    return order;
  }

  public List<Order> getOrders(User customer) {
    return orderRepo.findByCustomer(customer);
  }

  public Order getOrder(Long orderId) {
    return orderRepo.findById(orderId).orElseThrow();
  }
}
