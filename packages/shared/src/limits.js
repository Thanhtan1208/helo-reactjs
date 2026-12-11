// Giới hạn độ dài dùng chung: form React (maxLength) và server (validator) đọc cùng 1 chỗ,
// khớp với độ dài cột VARCHAR trong apps/api/migrations.
export const LIMITS = {
  memberName: 100,
  memberTask: 255,
  contactName: 100,
  contactEmail: 150,
  contactMessage: 2000,
  username: 50,
}
