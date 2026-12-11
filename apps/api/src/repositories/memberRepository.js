// Repository = tầng DUY NHẤT viết SQL cho bảng members. Dấu ? = tham số an toàn, chống SQL injection.
import { db } from '../config/db.js'

export async function findAll() {
  const [rows] = await db.query('SELECT id, name, task FROM members ORDER BY id')
  return rows
}

export async function create({ name, task }) {
  const [result] = await db.query('INSERT INTO members (name, task) VALUES (?, ?)', [name, task])
  return { id: result.insertId, name, task }
}

export async function remove(id) {
  const [result] = await db.query('DELETE FROM members WHERE id = ?', [id])
  return result.affectedRows > 0
}
