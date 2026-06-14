INSERT INTO users (name, email, country) VALUES
                                             ('Alice Smith', 'alice@example.com', 'USA'),
                                             ('Bob Johnson', 'bob@example.com', 'UK'),
                                             ('Charlie Brown', 'charlie@example.com', 'India');

INSERT INTO products (name, category, price) VALUES
                                                 ('Laptop', 'Electronics', 999.99),
                                                 ('Smartphone', 'Electronics', 699.00),
                                                 ('Desk Chair', 'Furniture', 150.00),
                                                 ('Coffee Mug', 'Accessories', 12.50);

INSERT INTO orders (user_id, product_id, quantity, order_date) VALUES
                                                                   (1, 1, 1, '2023-10-01'),
                                                                   (1, 4, 2, '2023-10-02'),
                                                                   (2, 2, 1, '2023-10-05'),
                                                                   (3, 3, 1, '2023-10-10'),
                                                                   (3, 1, 2, '2023-10-15');
