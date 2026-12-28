--1. Insert sample users

INSERT INTO users(name,email,password_hash) VALUES 
('Rahul Sharma','rahul@example.com','sample_hash_123'),
('Priya Singh','priya@example.com','sample_hash_456');

--2. Insert product categories 

INSERT INTO categories(name,description) VALUES 
('Electronics','Electronic gadgets and devices'),
('Fashion','Clothing and fashion products'),
('Accessories','Useful everyday accessories'),
('Home & Kitchen','Products for home and kitchen'),
('Books','Books and educational materials');

--3. Insert sample products 

INSERT INTO products(category_id,name,description,price_paise,
stock_quantity,sku) VALUES
(1,'Laptop','High performance laptop',5500000, 10, 'ELEC001'),
(1, 'Smartphone', 'Latest Android smartphone', 2500000, 15, 'ELEC002'),
(1, 'Wireless Headphones', 'Bluetooth wireless headphones', 350000, 20, 'ELEC003'),
(2, 'Cotton T-Shirt', 'Comfortable cotton t-shirt', 79900, 30, 'FASH001'),
(3, 'Smart Watch', 'Fitness tracking smart watch', 199900, 12, 'ACCS001');

-- 4. Insert product images

INSERT INTO product_images(product_id, image_url, alt_text, 
display_order, is_primary) VALUES
(1, 'https://example.com/laptop.jpg', 'Laptop front view', 1, TRUE),
(1, 'https://example.com/laptop-side.jpg', 'Laptop side view', 2, FALSE),
(2, 'https://example.com/smartphone.jpg', 'Smartphone front view', 1, TRUE),
(3, 'https://example.com/headphones.jpg', 'Wireless headphones', 1, TRUE),
(4, 'https://example.com/tshirt.jpg', 'Cotton T-shirt', 1, TRUE),
(5, 'https://example.com/smartwatch.jpg', 'Smart watch', 1, TRUE);

--5. Inseri sample carts 
INSERT INTO carts (user_id) VALUES
(2),
(3);

-- 6. Insert sample addresses

INSERT INTO addresses(user_id, full_name, phone,
 address_line1, city, state, postal_code, country, is_default) VALUES
(2, 'Rahul Sharma', '9876543210', '12 MG Road', 'Jamshedpur', 'Jharkhand', '831001', 'India', TRUE),
(3, 'Priya Singh', '9876501234', '45 Park Street', 'Kolkata', 'West Bengal', '700016', 'India', TRUE);

-- 7. Insert sample orders

INSERT INTO orders(user_id, status, total_paise, currency, shipping_address)
VALUES
(
    2,'pending',5850000,'INR',
    '{"full_name": "Rahul Sharma", "city": "Jamshedpur", "state": "Jharkhand"}'
),
(
    3,'paid',2699900,'INR',
    '{"full_name": "Priya Singh", "city": "Kolkata", "state": "West Bengal"}'
);

-- 8. Insert sample order items

INSERT INTO order_items(order_id, product_id, product_name, 
unit_price_paise, quantity) VALUES
(1, 1, 'Laptop', 5500000, 1),
(1, 3, 'Wireless Headphones', 350000, 1),
(2, 2, 'Smartphone', 2500000, 1),
(2, 5, 'Smart Watch', 199900, 1);

-- 9. Insert sample reviews

INSERT INTO reviews(product_id, user_id, rating, body) VALUES
(1, 2, 5, 'Excellent laptop. Great performance!'),
(3, 2, 4, 'Good sound quality and comfortable.'),
(2, 3, 5, 'Amazing smartphone with great features.'),
(5, 3, 4, 'Useful smartwatch with good battery life.');