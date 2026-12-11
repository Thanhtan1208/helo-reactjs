// Server = cầu nối giữa React và MySQL. Trình duyệt không kết nối thẳng MySQL được,
// và mật khẩu DB phải nằm ở đây (file .env), không bao giờ nằm trong code React.
import express from 'express'
import mysql from 'mysql2/promise'

// ⭐ Kết nối database (pool = giữ sẵn vài kết nối, dùng lại cho nhanh)
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
})

const app = express()
app.use(express.json()) // đọc body JSON của POST

// Lấy danh sách
app.get('/api/members', async (req, res) => {
  const [rows] = await db.query('SELECT id, name, task FROM members ORDER BY id')
  res.json(rows)
})

// Thêm mới. Dấu ? = tham số an toàn, chống SQL injection (KHÔNG cộng chuỗi SQL)
app.post('/api/members', async (req, res) => {
  const name = String(req.body.name ?? '').trim()
  const task = String(req.body.task ?? '').trim()
  if (!name) return res.status(400).json({ error: 'Thiếu tên' })
  const [result] = await db.query('INSERT INTO members (name, task) VALUES (?, ?)', [name, task])
  res.status(201).json({ id: result.insertId, name, task })
})

// Xóa
app.delete('/api/members/:id', async (req, res) => {
  await db.query('DELETE FROM members WHERE id = ?', [req.params.id])
  res.status(204).end()
})

// ponytail: chưa có đăng nhập, ai gọi được API đều thêm/xóa được. Thêm auth trước khi deploy thật.
const port = process.env.PORT || 3000
app.listen(port, () => console.log(`API: http://localhost:${port}/api/members`))
