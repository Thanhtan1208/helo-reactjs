import { request } from '@hello/shared'

export const sendContact = (contact) => request('/api/contacts', { method: 'POST', body: contact })
