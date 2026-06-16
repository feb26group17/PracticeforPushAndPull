-- ============================================
-- Car Rental System - Database Setup
-- Run this file in MySQL Workbench / CLI
-- ============================================

CREATE DATABASE IF NOT EXISTS car_rental_db;
USE car_rental_db;

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    password VARCHAR(255) NOT NULL,        -- bcrypt hashed
    role ENUM('customer', 'owner', 'admin') NOT NULL DEFAULT 'customer',
    status ENUM('active', 'pending_admin', 'blocked') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- SEED DATA (1 user per role)
-- All passwords below are: Test@123
-- (hashed using bcrypt with 10 salt rounds)
-- ============================================
INSERT INTO users (name, email, phone, password, role, status) VALUES
('Rahul Sharma', 'customer@test.com', '9876543210', '$2b$10$wH8H2Z5q1rZ9F0y3e1c8WeY6f3yqzj0pYqkqgq8X9bWqv1H9F5jKa', 'customer', 'active'),
('Suresh Patil', 'owner@test.com',    '9876543211', '$2b$10$wH8H2Z5q1rZ9F0y3e1c8WeY6f3yqzj0pYqkqgq8X9bWqv1H9F5jKa', 'owner', 'active'),
('Admin User',  'admin@test.com',    '9876543212', '$2b$10$wH8H2Z5q1rZ9F0y3e1c8WeY6f3yqzj0pYqkqgq8X9bWqv1H9F5jKa', 'admin', 'active');

-- ============================================
-- NOTE:
-- The hash above is a PLACEHOLDER and will NOT match "Test@123"
-- when MySQL runs this directly, because bcrypt hashes are generated
-- by code, not SQL.
--
-- Instead, run the Node script: backend/seed.js
-- It will hash "Test@123" properly and insert the 3 users for you.
-- After running seed.js, you can delete/ignore the INSERT above.
-- ============================================
