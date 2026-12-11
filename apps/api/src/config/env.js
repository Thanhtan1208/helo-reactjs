// Đọc biến môi trường 1 chỗ. Thiếu biến quan trọng → dừng ngay khi khởi động (dễ thấy lỗi hơn là sập giữa chừng).
for (const key of ['DB_HOST', 'DB_USER', 'DB_NAME', 'JWT_SECRET']) {
  if (!process.env[key]) throw new Error(`Thiếu biến ${key} trong apps/api/.env (xem .env.example)`)
}

export const env = {
  port: Number(process.env.PORT) || 3000,
  isProduction: process.env.NODE_ENV === 'production',
  db: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME,
  },
  jwtSecret: process.env.JWT_SECRET,
}
