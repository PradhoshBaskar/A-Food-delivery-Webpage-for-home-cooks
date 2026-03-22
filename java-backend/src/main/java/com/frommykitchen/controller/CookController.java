package com.frommykitchen.controller;

import com.frommykitchen.model.*;
import com.frommykitchen.repo.UserRepository;
import com.frommykitchen.service.FoodService;
import jakarta.validation.constraints.*;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller @RequiredArgsConstructor
@RequestMapping("/cook")
public class CookController {
  private final FoodService food;
  private final UserRepository users;

  @GetMapping
  public String dashboard(Model model, Authentication auth) {
    var owner = users.findByEmail(auth.getName()).orElseThrow();
    model.addAttribute("myItems", food.byOwner(owner.getId()));
    model.addAttribute("form", new CreateFoodForm());
    model.addAttribute("categories", Category.values());
    return "cook";
  }

  @PostMapping("/add")
  public String add(@ModelAttribute CreateFoodForm form, Authentication auth) {
    var owner = users.findByEmail(auth.getName()).orElseThrow();
    var item = FoodItem.builder()
      .owner(owner)
      .name(form.name)
      .category(form.category)
      .imageUrl(form.imageUrl)
      .description(form.description)
      .priceCents(form.priceCents)
      .available(true)
      .build();
    food.save(item);
    return "redirect:/cook";
  }

  @PostMapping("/delete/{id}")
  public String delete(@PathVariable Long id) {
    food.delete(id);
    return "redirect:/cook";
  }

  @Data
  public static class CreateFoodForm {
    @NotBlank public String name;
    public Category category;
    @NotBlank public String imageUrl;
    public String description;
    @Min(100) public Integer priceCents;
  }
}
