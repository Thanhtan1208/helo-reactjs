import { db } from '../config/db.js'

export async function findByUsername(username) {
  const [[user]] = await db.query(
    'SELECT id, username, password_hash FROM users WHERE username = ?',
    [username],
  )
  return user ?? null
}

// Tạo mới, hoặc đặt lại mật khẩu nếu username đã tồn tại
export async function upsert(username, passwordHash) {
  await db.query(
    'INSERT INTO users (username, password_hash) VALUES (?, ?) ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)',
    [username, passwordHash],
  )
}
