package com.frommykitchen.controller;

import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class CsrfController {

  @GetMapping("/api/csrf")
  public Map<String, String> csrf(CsrfToken token) {
    // This endpoint forces creation of the CSRF token and Cookie (CookieCsrfTokenRepository)
    // The CsrfToken will be available and the cookie set on the response.
    return Map.of("token", token.getToken());
  }
}
