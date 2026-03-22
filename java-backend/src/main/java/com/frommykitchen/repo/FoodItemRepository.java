package com.frommykitchen.repo;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.frommykitchen.model.*;

public interface FoodItemRepository extends JpaRepository<FoodItem, Long> {
  List<FoodItem> findByCategory(Category category);
  List<FoodItem> findByOwnerId(Long ownerId);
}
