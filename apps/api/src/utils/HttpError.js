// Lỗi có mã HTTP. Ném ở bất kỳ tầng nào → middlewares/errorHandler trả về JSON { error }.
export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}
