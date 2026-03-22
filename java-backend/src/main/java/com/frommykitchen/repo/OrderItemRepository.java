package com.frommykitchen.repo;

import com.frommykitchen.model.OrderItem;
import com.frommykitchen.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
  List<OrderItem> findByOrder(Order order);
}
