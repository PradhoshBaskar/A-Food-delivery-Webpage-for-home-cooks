package com.frommykitchen.controller;

import com.frommykitchen.model.Role;
import com.frommykitchen.model.User;
import com.frommykitchen.repo.UserRepository;
import com.frommykitchen.service.UserService;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller @RequiredArgsConstructor
public class AuthController {
  private final UserRepository users;
  private final UserService userService;

  @GetMapping("/login")
  public String loginPage(@RequestParam(value = "error", required = false) String error, Model model) {
    model.addAttribute("error", error != null);
    return "login";
  }

  // After Spring Security login success, redirect to selected portal
  // Accept both POST (from form) and GET (redirect from Spring Security) so the
  // defaultSuccessUrl redirect works reliably.
  @RequestMapping(value = "/post-login", method = {RequestMethod.POST, RequestMethod.GET})
  public String postLogin(HttpServletRequest request, Authentication auth) {
    // get portal choice from session set by login page
    String portal = (String) request.getSession().getAttribute("portal");
    if (portal == null) portal = "customer";
    // FIX: Changed Var to User and removed unnecessary clojure import
    User user = users.findByEmail(auth.getName()).orElseThrow();
    return switch (portal) {
      case "cook" -> "redirect:/cook";
      case "admin" -> "redirect:/cook"; // admin behaves as cook too
      default -> "redirect:/";
    };
  }

  @PostMapping("/set-portal")
  public String setPortal(HttpServletRequest request, @RequestParam String portal) {
    request.getSession().setAttribute("portal", portal);
    return "redirect:/login";
  }

  // Simple register route for dev
  @SuppressWarnings("null")
  @PostMapping("/dev-register")
  public String devRegister(@RequestParam String email, @RequestParam String password, @RequestParam Role role) {
    if (users.findByEmail(email).isPresent()) return "redirect:/login?error=true";
    users.save(User.builder().email(email).passwordHash(userService.hash(password)).role(role).displayName(email).build());
    return "redirect:/login";
  }
}
