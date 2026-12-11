// Điểm khởi động: chỉ mở cổng. Luồng 1 request:
// routes → middlewares (requireAuth) → controllers → validators + services → repositories → config/db (MySQL)
import app from './app.js'
import { env } from './config/env.js'

app.listen(env.port, () => console.log(`API: http://localhost:${env.port}/api`))
