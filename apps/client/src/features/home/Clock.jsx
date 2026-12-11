import { useEffect, useState } from 'react'

// Demo Virtual DOM: mở DevTools > Elements, chỉ có dòng giờ nhấp nháy
// (React chỉ cập nhật đúng text node thay đổi, không vẽ lại cả trang)
function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="card">
      <p>Đoạn này không đổi</p>
      <p>Bây giờ là: <b>{now.toLocaleTimeString('vi-VN')}</b></p>
    </div>
  )
}

export default Clock
