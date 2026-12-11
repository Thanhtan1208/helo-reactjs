// services/ = nơi gọi API. Component chỉ lo hiển thị.
// '/api' được Vite chuyển sang server Node (xem vite.config.js) → server đọc MySQL.
export async function getMembers() {
  const res = await fetch('/api/members')
  if (!res.ok) throw new Error('Không tải được danh sách thành viên')
  return res.json()
}
