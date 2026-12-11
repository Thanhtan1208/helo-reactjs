// ⭐ KẾT NỐI DATABASE NẰM Ở ĐÂY. Chỉ tầng repositories/ được import file này.
import mysql from 'mysql2/promise'
import { env } from './env.js'

export const db = mysql.createPool(env.db)
