import { db } from '../config/db.js'

export async function findAll() {
  const [rows] = await db.query(
    'SELECT id, name, email, message, created_at FROM contacts ORDER BY id DESC',
  )
  return rows
}

export async function count() {
  const [[row]] = await db.query('SELECT COUNT(*) AS total FROM contacts')
  return row.total
}

export async function create({ name, email, message }) {
  const [result] = await db.query(
    'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)',
    [name, email, message],
  )
  return { id: result.insertId }
}

export async function remove(id) {
  const [result] = await db.query('DELETE FROM contacts WHERE id = ?', [id])
  return result.affectedRows > 0
}
