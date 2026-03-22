INSERT INTO users(id, email, password_hash, role, display_name) VALUES
  (1, 'customer@example.com', '{bcrypt}$2a$10$nK3B6G3l3p5n9DqF1xwNnOMz6k3e7uHcZ3iB0z7R0s3pF3S1P6u1a', 'CUSTOMER', 'Priya'),
  (2, 'cook@example.com', '{bcrypt}$2a$10$nK3B6G3l3p5n9DqF1xwNnOMz6k3e7uHcZ3iB0z7R0s3pF3S1P6u1a', 'COOK', 'Anita'),
  (3, 'admin@example.com', '{bcrypt}$2a$10$nK3B6G3l3p5n9DqF1xwNnOMz6k3e7uHcZ3iB0z7R0s3pF3S1P6u1a', 'ADMIN', 'Admin');
-- password for all is: password

INSERT INTO food_items(id, owner_id, name, category, image_url, description, price_cents, available) VALUES
  (1, 2, 'Chocolate Truffle Cake', 'Cakes', '/images/cake-truffle.jpg', 'Rich chocolate sponge with ganache', 8999, true),
  (2, 2, 'Blueberry Pancakes', 'Pancakes', '/images/pancakes-blueberry.jpg', 'Buttermilk pancakes with blueberry compote', 3999, true),
  (3, 2, 'Banana Walnut Muffins', 'Muffins', '/images/muffins-banana.jpg', 'Nutty and moist muffins', 2999, true),
  (4, 2, 'Gulab Jamun', 'Sweets', '/images/gulab-jamun.jpg', 'Classic Indian sweet', 1999, true),
  (5, 2, 'Paneer Butter Masala', 'NorthIndianCurries', '/images/paneer-butter-masala.jpg', 'Creamy tomato gravy', 4999, true);
