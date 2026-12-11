// app = cấu hình Express (tách khỏi server.js để sau này test được mà không cần mở cổng)
import express from 'express'
import cookieParser from 'cookie-parser'
import routes from './routes/index.js'
import { errorHandler, notFound } from './middlewares/errorHandler.js'

const app = express()

app.disable('x-powered-by') // không khoe "Express" trong header
app.use(express.json({ limit: '100kb' }))
app.use(cookieParser())

app.use('/api', routes)
app.use(notFound)
app.use(errorHandler) // luôn đặt cuối cùng

export default app
