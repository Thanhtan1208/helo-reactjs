// Bắt MỌI lỗi (Express 5 tự chuyển lỗi của hàm async tới đây) → luôn trả JSON { error }.
export function notFound(req, res) {
  res.status(404).json({ error: 'Không tìm thấy API' })
}

// eslint-disable-next-line no-unused-vars -- Express nhận diện error handler nhờ đủ 4 tham số
export function errorHandler(err, req, res, next) {
  // Lỗi có chủ đích (HttpError) hoặc lỗi 4xx của Express (vd JSON sai cú pháp) → trả nguyên thông báo
  const status = err.status ?? err.statusCode ?? 500
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Dữ liệu gửi lên không đúng định dạng JSON' })
  if (status < 500) return res.status(status).json({ error: err.expose === false ? 'Yêu cầu không hợp lệ' : err.message })
  console.error(err) // lỗi lạ: ghi log để dev xem, không lộ chi tiết cho người dùng
  res.status(500).json({ error: 'Lỗi máy chủ, vui lòng thử lại sau' })
}
