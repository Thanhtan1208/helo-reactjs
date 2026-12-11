import * as contactRepository from '../repositories/contactRepository.js'
import { HttpError } from '../utils/HttpError.js'

export const listContacts = () => contactRepository.findAll()

export const countContacts = () => contactRepository.count()

export const createContact = (contact) => contactRepository.create(contact)

export async function deleteContact(id) {
  if (!(await contactRepository.remove(id))) throw new HttpError(404, 'Không tìm thấy tin nhắn')
}
