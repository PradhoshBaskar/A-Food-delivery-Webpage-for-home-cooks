package com.frommykitchen.controller;

import com.frommykitchen.model.User;
import com.frommykitchen.service.CartService;
import com.frommykitchen.service.OrderService;
import com.frommykitchen.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller @RequiredArgsConstructor
@RequestMapping("/checkout")
public class CheckoutController {
  private final CartService cartService;
  private final OrderService orderService;
  private final UserService userService;

  @GetMapping
  public String checkout(Authentication auth, Model model) {
    User user = userService.getByEmail(auth.getName());
    var items = cartService.getCart(user);
    if (items.isEmpty()) return "redirect:/customer";
    model.addAttribute("items", items);
    model.addAttribute("total", cartService.getTotal(user));
    model.addAttribute("user", user);
    return "checkout";
  }

  @PostMapping
  public String placeOrder(Authentication auth, @RequestParam String address, @RequestParam String paymentMethod, Model model) {
    User user = userService.getByEmail(auth.getName());
    var order = orderService.createOrder(user, address, paymentMethod);
    return "redirect:/order/" + order.getId();
  }

  @GetMapping("/{orderId}")
  public String orderConfirmation(@PathVariable Long orderId, Model model) {
    var order = orderService.getOrder(orderId);
    model.addAttribute("order", order);
    model.addAttribute("items", order.getId()); // fetch via service
    return "order-confirmation";
  }
}
