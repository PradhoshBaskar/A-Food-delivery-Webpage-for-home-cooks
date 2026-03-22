package com.frommykitchen.controller;

import com.frommykitchen.model.User;
import com.frommykitchen.service.CartService;
import com.frommykitchen.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/cart")
public class ApiCartController {
  private final CartService cartService;
  private final UserService userService;

  @PostMapping("/add")
  public ResponseEntity<?> addToCart(Authentication auth, @RequestParam Long foodId, @RequestParam(defaultValue = "1") Integer qty) {
    if (auth == null || !auth.isAuthenticated()) {
      return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "unauthenticated"));
    }
    User user = userService.getByEmail(auth.getName());
    cartService.addToCart(user, foodId, qty);
    return ResponseEntity.ok(Map.of("status", "ok"));
  }

  @PostMapping("/update")
  public ResponseEntity<?> update(Authentication auth, @RequestParam Long foodId, @RequestParam Integer qty) {
    if (auth == null || !auth.isAuthenticated()) {
      return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "unauthenticated"));
    }
    User user = userService.getByEmail(auth.getName());
    cartService.updateQuantity(user, foodId, qty);
    return ResponseEntity.ok(Map.of("status", "ok"));
  }

  @PostMapping("/remove")
  public ResponseEntity<?> remove(Authentication auth, @RequestParam Long foodId) {
    if (auth == null || !auth.isAuthenticated()) {
      return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "unauthenticated"));
    }
    User user = userService.getByEmail(auth.getName());
    cartService.removeFromCart(user, foodId);
    return ResponseEntity.ok(Map.of("status", "ok"));
  }
}
