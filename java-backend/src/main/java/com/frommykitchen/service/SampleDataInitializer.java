package com.frommykitchen.service;

import com.frommykitchen.model.*;
import com.frommykitchen.repo.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class SampleDataInitializer implements CommandLineRunner {
  private final FoodItemRepository foods;
  private final UserRepository users;

  @Override
  public void run(String... args) throws Exception {
    // Only initialize if no foods exist
    if (foods.count() > 0) return;

    // Create a sample home cook user
    User sampleCook = User.builder()
      .email("baker@example.com")
      .passwordHash("hashed_password")
      // THIS IS THE CORRECTED LINE 24: Must use displayName() to match User.java
      .displayName("Priya's Kitchen") 
      .role(Role.COOK)
      .build();
    sampleCook = users.save(sampleCook);

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Chocolate Fudge Cake")
      .category(Category.Cakes)
      .description("Rich, moist chocolate cake with smooth fudge frosting. Serves 4-6 people.")
      .priceCents(50000) // ₹500
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Vanilla Pound Cake")
      .category(Category.Cakes)
      .description("Classic vanilla pound cake with a tender crumb. Perfect for any occasion.")
      .priceCents(35000) // ₹350
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Butter Pancakes")
      .category(Category.Pancakes)
      .description("Fluffy, golden-brown pancakes made with fresh butter. Pack of 6.")
      .priceCents(25000) // ₹250
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Blueberry Pancakes")
      .category(Category.Pancakes)
      .description("Soft pancakes loaded with fresh blueberries. Pack of 6.")
      .priceCents(30000) // ₹300
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Chocolate Chip Muffins")
      .category(Category.Muffins)
      .description("Moist chocolate chip muffins. Pack of 4.")
      .priceCents(22000) // ₹220
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Banana Walnut Muffins")
      .category(Category.Muffins)
      .description("Healthy banana muffins with crunchy walnuts. Pack of 4.")
      .priceCents(24000) // ₹240
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Gulab Jamun")
      .category(Category.Sweets)
      .description("Soft, spongy gulab jamuns soaked in sugar syrup. Pack of 8.")
      .priceCents(20000) // ₹200
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Jalebi")
      .category(Category.Sweets)
      .description("Crispy, bright jalebi pieces. Fresh and sweet. 200g pack.")
      .priceCents(18000) // ₹180
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Butter Chicken Curry")
      .category(Category.NorthIndianCurries)
      .description("Creamy, rich butter chicken with aromatic spices. Serves 2-3.")
      .priceCents(45000) // ₹450
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Paneer Tikka Masala")
      .category(Category.NorthIndianCurries)
      .description("Soft paneer in a spiced tomato-based sauce. Serves 2-3.")
      .priceCents(40000) // ₹400
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Dal Makhani")
      .category(Category.NorthIndianCurries)
      .description("Creamy black lentil curry cooked overnight. Serves 2-3.")
      .priceCents(35000) // ₹350
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Sambar")
      .category(Category.SouthIndian)
      .description("Tangy South Indian sambar with lentils and vegetables. Serves 2-3.")
      .priceCents(32000) // ₹320
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Coconut Chutney")
      .category(Category.SouthIndian)
      .description("Fresh coconut chutney with green chilies. 200g pack.")
      .priceCents(15000) // ₹150
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Naan Bread")
      .category(Category.Breads)
      .description("Soft, fluffy naan baked in a tandoor. Pack of 4.")
      .priceCents(18000) // ₹180
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Roti")
      .category(Category.Breads)
      .description("Whole wheat roti, freshly made. Pack of 6.")
      .priceCents(12000) // ₹120
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Samosa")
      .category(Category.Snacks)
      .description("Crispy potato and pea samosas. Pack of 6.")
      .priceCents(16000) // ₹160
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Pakora Mix")
      .category(Category.Snacks)
      .description("Assorted crispy pakoras with mint chutney. 250g pack.")
      .priceCents(20000) // ₹200
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Masala Chai")
      .category(Category.Beverages)
      .description("Aromatic spiced tea. Serves 2.")
      .priceCents(10000) // ₹100
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());

    foods.save(FoodItem.builder()
      .owner(sampleCook)
      .name("Fresh Mango Lassi")
      .category(Category.Beverages)
      .description("Creamy yogurt-based mango drink. 500ml.")
      .priceCents(15000) // ₹150
      .imageUrl("/placeholder.svg?height=200&width=200")
      .available(true)
      .build());
  }
}
