package com.frommykitchen.controller;

import com.frommykitchen.model.Category;
import com.frommykitchen.service.FoodService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller @RequiredArgsConstructor
public class HomeController {
  private final FoodService food;

  @GetMapping("/")
  public String landing(Model model, @RequestParam(value = "category", required = false) Category category) {
    model.addAttribute("categories", Category.values());
    model.addAttribute("activeCategory", category);
    model.addAttribute("items", category == null ? food.all() : food.byCategory(category));
    return "index";
  }

  @GetMapping("/catalog")
  public String catalog(Model model, @RequestParam(value = "category", required = false) Category category) {
    return landing(model, category);
  }

  @GetMapping("/customer")
  public String customer(Model model) {
    return "catalog";
  }
}
