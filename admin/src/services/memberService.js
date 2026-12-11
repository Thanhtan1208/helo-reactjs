// services/ = nơi gọi API. Component chỉ lo hiển thị.
// '/api' được Vite chuyển sang server Node (xem vite.config.js) → server đọc/ghi MySQL.
async function request(url, options) {
  const res = await fetch(url, options)
  if (!res.ok) throw new Error(`Lỗi API ${res.status}`)
  return res.status === 204 ? null : res.json()
}

export const getMembers = () => request('/api/members')

export const addMember = (member) =>
  request('/api/members', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(member),
  })

export const deleteMember = (id) => request(`/api/members/${id}`, { method: 'DELETE' })
