package com.frommykitchen.controller;

import com.frommykitchen.model.*;
import com.frommykitchen.service.FoodService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController @RequiredArgsConstructor
@RequestMapping("/api")
public class ApiController {
  private final FoodService food;

  @GetMapping("/foods")
  public List<FoodItem> foods(@RequestParam(required = false) Category category) {
    return category == null ? food.all() : food.byCategory(category);
  }

  @GetMapping("/cook/my")
  public List<FoodItem> my(Authentication auth) {
    // useful for SPA integrations
    return Collections.emptyList();
  }
}
