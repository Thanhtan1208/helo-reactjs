// npm run db:migrate → tạo database (nếu chưa có) + chạy các file migrations/*.sql CHƯA chạy, theo thứ tự tên.
// npm run db:seed    → như trên + chạy seeds/*.sql (dữ liệu mẫu).
// Đã chạy file nào thì ghi vào bảng schema_migrations → lần sau bỏ qua.
// Quy tắc: muốn đổi bảng thì THÊM file mới (004_...sql), KHÔNG sửa file đã chạy.
import { readdir, readFile } from 'node:fs/promises'
import mysql from 'mysql2/promise'
import { env } from '../src/config/env.js'

const dir = (name) => new URL(`../${name}/`, import.meta.url)
const sqlFiles = async (name) => (await readdir(dir(name))).filter((f) => f.endsWith('.sql')).sort()

const { database, ...server } = env.db
const conn = await mysql.createConnection({ ...server, multipleStatements: true })

try {
  await conn.query(
    `CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  )
  await conn.changeUser({ database })
  await conn.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
    name VARCHAR(255) PRIMARY KEY,
    run_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`)

  const [rows] = await conn.query('SELECT name FROM schema_migrations')
  const done = new Set(rows.map((r) => r.name))
  let count = 0
  for (const file of await sqlFiles('migrations')) {
    if (done.has(file)) continue
    await conn.query(await readFile(new URL(file, dir('migrations')), 'utf8'))
    await conn.query('INSERT INTO schema_migrations (name) VALUES (?)', [file])
    console.log(`✓ migration ${file}`)
    count++
  }
  console.log(count ? `Đã chạy ${count} migration.` : 'Database đã mới nhất.')

  if (process.argv.includes('--seed')) {
    for (const file of await sqlFiles('seeds')) {
      await conn.query(await readFile(new URL(file, dir('seeds')), 'utf8'))
      console.log(`✓ seed ${file}`)
    }
  }
} finally {
  await conn.end()
}
