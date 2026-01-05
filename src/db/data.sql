-- Active: 1766419843621@@127.0.0.1@5433@auto_exam2

CREATE TABLE cars(
  id SERIAL PRIMARY KEY,
  name VARCHAR(50),
  price INT,
  color VARCHAR(10),
  year VARCHAR(10)
);
INSERT INTO cars(name, price, color, year) VALUES 
  ('cobalt', 120000000, 'white', '2025'),
  ('traker', 200000000, 'black', '2024'),
  ('malibu', 250000000, 'grey', '2023');

SELECT * FROM cars;

CREATE TABLE customers(
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(50),
  age INT,
  contact VARCHAR(13)
);

INSERT INTO customers(full_name, age, contact) VALUES 
  ('Ali', 22, '903551116'),
  ('Vali', 26, '333351116'),
  ('Amir', 25, '903552023');

SELECT * FROM customers;

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  car_id INT REFERENCES cars(id),
  customer_id INT REFERENCES customers(id),
  start_date DATE DEFAULT CURRENT_DATE, 
  end_date DATE,                         
  month_count INT,                       
  payment_date DATE                       
);

INSERT INTO orders(
  car_id, customer_id, end_date, month_count, payment_date
) VALUES
(1, 1, '2026-03-01', 3, '2026-01-01'),
(2, 2, '2026-01-01', 1, '2026-01-01');


CREATE TABLE payments (
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id),
  created_at DATE DEFAULT CURRENT_DATE, 
  amount INT                       
);

INSERT INTO payments(
  order_id, amount
) VALUES
(1, 1),
(2, 2);

