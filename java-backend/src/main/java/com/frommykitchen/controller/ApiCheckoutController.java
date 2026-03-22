package com.frommykitchen.controller;

import com.frommykitchen.model.User;
import com.frommykitchen.service.OrderService;
import com.frommykitchen.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/checkout")
public class ApiCheckoutController {
  private final OrderService orderService;
  private final UserService userService;

  @PostMapping
  public ResponseEntity<?> placeOrder(Authentication auth, @RequestParam String address, @RequestParam String paymentMethod) {
    if (auth == null || !auth.isAuthenticated()) {
      return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "unauthenticated"));
    }
    User user = userService.getByEmail(auth.getName());
    var order = orderService.createOrder(user, address, paymentMethod);
    return ResponseEntity.ok(Map.of("orderId", order.getId()));
  }
}
