-- Chạy 1 lần để tạo database: mysql -uroot < server/schema.sql (hoặc dán vào phpMyAdmin)
CREATE DATABASE IF NOT EXISTS hello_react CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hello_react;

CREATE TABLE IF NOT EXISTS members (
  id   INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  task VARCHAR(255) NOT NULL DEFAULT ''
);

INSERT INTO members (name, task) VALUES
  ('Thành viên A', 'Header + Footer'),
  ('Thành viên B', 'Trang Home'),
  ('Thành viên C', 'Deploy Vercel');
