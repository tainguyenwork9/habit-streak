-- Create database if not exists
CREATE DATABASE IF NOT EXISTS streakup CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE streakup;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL DEFAULT 'Nguyễn Tài',
    avatar_url TEXT NULL,
    level INT NOT NULL DEFAULT 12,
    xp INT NOT NULL DEFAULT 1150,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Habits table
CREATE TABLE IF NOT EXISTS habits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    goal VARCHAR(255) NOT NULL,
    emoji VARCHAR(50) NOT NULL DEFAULT '🔥',
    current_streak INT NOT NULL DEFAULT 0,
    record_streak INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active TINYINT(1) DEFAULT 1,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Habit Logs table
CREATE TABLE IF NOT EXISTS habit_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    habit_id INT NOT NULL,
    completed_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (habit_id) REFERENCES habits(id) ON DELETE CASCADE,
    UNIQUE KEY unique_habit_date (habit_id, completed_date)
);
