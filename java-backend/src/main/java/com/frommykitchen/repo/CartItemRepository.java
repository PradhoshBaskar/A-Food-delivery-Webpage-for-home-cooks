package com.frommykitchen.repo;

import com.frommykitchen.model.CartItem;
import com.frommykitchen.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
  List<CartItem> findByUser(User user);
  Optional<CartItem> findByUserAndFoodItemId(User user, Long foodItemId);
  void deleteByUser(User user);
}
