package com.frommykitchen.service;

import com.frommykitchen.model.*;
import com.frommykitchen.repo.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service @RequiredArgsConstructor
public class CartService {
  private final CartItemRepository cartRepo;
  private final FoodItemRepository foodRepo;

  public void addToCart(User user, Long foodItemId, Integer quantity) {
    FoodItem food = foodRepo.findById(foodItemId).orElseThrow();
    var existing = cartRepo.findByUserAndFoodItemId(user, foodItemId);
    if (existing.isPresent()) {
      CartItem item = existing.get();
      item.setQuantity(item.getQuantity() + quantity);
      cartRepo.save(item);
    } else {
      cartRepo.save(CartItem.builder()
        .user(user)
        .foodItem(food)
        .quantity(quantity)
        .build());
    }
  }

  public void updateQuantity(User user, Long foodItemId, Integer quantity) {
    var item = cartRepo.findByUserAndFoodItemId(user, foodItemId).orElseThrow();
    if (quantity <= 0) {
      cartRepo.delete(item);
    } else {
      item.setQuantity(quantity);
      cartRepo.save(item);
    }
  }

  public void removeFromCart(User user, Long foodItemId) {
    var item = cartRepo.findByUserAndFoodItemId(user, foodItemId).orElseThrow();
    cartRepo.delete(item);
  }

  public List<CartItem> getCart(User user) {
    return cartRepo.findByUser(user);
  }

  public Integer getTotal(User user) {
    return cartRepo.findByUser(user).stream()
      .mapToInt(item -> item.getFoodItem().getPriceCents() * item.getQuantity())
      .sum();
  }

  public void clearCart(User user) {
    cartRepo.deleteByUser(user);
  }
}
