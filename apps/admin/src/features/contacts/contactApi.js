import { api } from '../../lib/api.js'

export const getContacts = () => api('/api/contacts')

export const countContacts = () => api('/api/contacts/count')

export const deleteContact = (id) => api(`/api/contacts/${id}`, { method: 'DELETE' })
