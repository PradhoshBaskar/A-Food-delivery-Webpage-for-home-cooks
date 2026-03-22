package com.frommykitchen.service;

import com.frommykitchen.model.*;
import com.frommykitchen.repo.FoodItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.*;

@Service @RequiredArgsConstructor
public class FoodService {
  private final FoodItemRepository foods;
  public List<FoodItem> all() { return foods.findAll(); }
  public List<FoodItem> byCategory(Category c) { return foods.findByCategory(c); }
  public List<FoodItem> byOwner(Long id) { return foods.findByOwnerId(id); }
  public FoodItem save(FoodItem f) { return foods.save(f); }
  public void delete(Long id) { foods.deleteById(id); }
  public Optional<FoodItem> find(Long id) { return foods.findById(id); }
}
