// Gọi API cho các trang admin. Hết phiên đăng nhập (401) → đưa về trang đăng nhập.
import { request } from '@hello/shared'

export async function api(url, options) {
  try {
    return await request(url, options)
  } catch (err) {
    if (err.status === 401) window.location.href = '/login'
    throw err
  }
}
