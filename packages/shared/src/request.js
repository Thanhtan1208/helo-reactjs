// Hàm gọi API dùng chung cho client và admin.
// request('/api/x', { method: 'POST', body: {...} }) → tự JSON hóa body, tự đọc JSON trả về.
// Lỗi → throw Error có .status (vd 401) và .message lấy từ server.
export async function request(url, { body, headers, ...options } = {}) {
  const res = await fetch(url, {
    ...options,
    headers: body ? { 'Content-Type': 'application/json', ...headers } : headers,
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) {
    const err = new Error(data?.error || `Lỗi máy chủ (${res.status})`)
    err.status = res.status
    throw err
  }
  return data
}
