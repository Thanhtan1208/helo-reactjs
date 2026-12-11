import { api } from '../../lib/api.js'

export const getMembers = () => api('/api/members')

export const addMember = (member) => api('/api/members', { method: 'POST', body: member })

export const deleteMember = (id) => api(`/api/members/${id}`, { method: 'DELETE' })
