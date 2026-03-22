package com.frommykitchen.controller;

import com.frommykitchen.model.User;
import com.frommykitchen.service.CartService;
import com.frommykitchen.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller @RequiredArgsConstructor
@RequestMapping("/cart")
public class CartController {
  private final CartService cartService;
  private final UserService userService;

  @GetMapping
  public String viewCart(Authentication auth, Model model) {
    User user = userService.getByEmail(auth.getName());
    model.addAttribute("items", cartService.getCart(user));
    model.addAttribute("total", cartService.getTotal(user));
    return "cart";
  }

  @PostMapping("/add")
  public String addToCart(Authentication auth, @RequestParam Long foodId, @RequestParam(defaultValue = "1") Integer qty) {
    User user = userService.getByEmail(auth.getName());
    cartService.addToCart(user, foodId, qty);
    return "redirect:/cart";
  }

  @PostMapping("/update")
  public String updateQuantity(Authentication auth, @RequestParam Long foodId, @RequestParam Integer qty) {
    User user = userService.getByEmail(auth.getName());
    cartService.updateQuantity(user, foodId, qty);
    return "redirect:/cart";
  }

  @PostMapping("/remove")
  public String removeFromCart(Authentication auth, @RequestParam Long foodId) {
    User user = userService.getByEmail(auth.getName());
    cartService.removeFromCart(user, foodId);
    return "redirect:/cart";
  }
}
