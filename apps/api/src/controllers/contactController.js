import * as contactService from '../services/contactService.js'
import { validateContact } from '../validators/contactValidator.js'
import { parseId } from '../validators/common.js'

export async function list(req, res) {
  res.json(await contactService.listContacts())
}

export async function count(req, res) {
  res.json({ total: await contactService.countContacts() })
}

export async function create(req, res) {
  res.status(201).json(await contactService.createContact(validateContact(req.body)))
}

export async function remove(req, res) {
  await contactService.deleteContact(parseId(req.params.id))
  res.status(204).end()
}
