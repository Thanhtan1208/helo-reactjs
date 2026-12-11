// Tạo tài khoản admin (hoặc đặt lại mật khẩu nếu đã có):
//   npm run create-user -- <tên-đăng-nhập> <mật-khẩu>
import { hashPassword } from '../src/utils/password.js'
import { upsert } from '../src/repositories/userRepository.js'
import { db } from '../src/config/db.js'

const [username, password] = process.argv.slice(2)
if (!username || !password) {
  console.error('Cách dùng: npm run create-user -- <tên-đăng-nhập> <mật-khẩu>')
  process.exit(1)
}
if (password.length < 8) {
  console.error('Mật khẩu tối thiểu 8 ký tự')
  process.exit(1)
}

await upsert(username, await hashPassword(password))
console.log(`✓ Đã tạo/cập nhật tài khoản "${username}"`)
await db.end()
