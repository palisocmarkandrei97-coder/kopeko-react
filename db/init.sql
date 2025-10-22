-- init.sql: Create database 'kopeko' and a sample 'menu' table
CREATE DATABASE IF NOT EXISTS kopeko CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE kopeko;

CREATE TABLE IF NOT EXISTS menu (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(8,2) NOT NULL DEFAULT 0.00,
  category VARCHAR(100),
  available TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- sample data
INSERT INTO menu (name, description, price, category, available) VALUES
('Margherita Pizza', 'Classic pizza with tomato, mozzarella and basil', 8.50, 'Pizza', 1),
('Caesar Salad', 'Romaine lettuce with Caesar dressing and croutons', 6.00, 'Salads', 1),
('Tiramisu', 'Coffee-flavoured Italian dessert', 4.50, 'Desserts', 1)
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- reservations table
CREATE TABLE IF NOT EXISTS reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  party_size INT NOT NULL DEFAULT 1,
  reservation_date DATETIME NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
