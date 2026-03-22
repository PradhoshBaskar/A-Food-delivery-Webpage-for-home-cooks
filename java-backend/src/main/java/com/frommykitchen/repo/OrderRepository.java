package com.frommykitchen.repo;

import com.frommykitchen.model.Order;
import com.frommykitchen.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
  List<Order> findByCustomer(User customer);
}
