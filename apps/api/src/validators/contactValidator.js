import { LIMITS } from '@hello/shared'
import { HttpError } from '../utils/HttpError.js'
import { text } from './common.js'

export function validateContact(body = {}) {
  const contact = {
    name: text(body.name, { label: 'họ tên', max: LIMITS.contactName, required: true }),
    email: text(body.email, { label: 'email', max: LIMITS.contactEmail, required: true }),
    message: text(body.message, { label: 'nội dung', max: LIMITS.contactMessage, required: true }),
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) throw new HttpError(400, 'Email không hợp lệ')
  return contact
}
