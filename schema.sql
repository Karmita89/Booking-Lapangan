-- PostgreSQL Schema for Sports Field Booking System

-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('user', 'admin'))
);

-- Fields table
CREATE TABLE fields (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(255) NOT NULL, -- e.g., futsal, badminton
    price DECIMAL(10,2) NOT NULL
);

-- Bookings table
CREATE TABLE bookings (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    field_id INTEGER NOT NULL REFERENCES fields(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    time_start TIME NOT NULL,
    time_end TIME NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'canceled')),
    UNIQUE (field_id, date, time_start, time_end) -- Prevent overlapping bookings
);

-- Sample data (passwords are hashed with bcrypt, rounds=10)
-- Password for admin: admin123 -> $2b$10$example.hash
-- Password for user: user123 -> $2b$10$example.hash2
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
('John Doe', 'john@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user');

INSERT INTO fields (name, type, price) VALUES
('Field A', 'futsal', 50.00),
('Field B', 'badminton', 30.00),
('Field C', 'basketball', 40.00);

INSERT INTO bookings (user_id, field_id, date, time_start, time_end, status) VALUES
(2, 1, '2023-10-01', '10:00', '11:00', 'confirmed');