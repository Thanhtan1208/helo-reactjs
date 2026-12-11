// Controller = nhận request → gọi validator + service → trả response. Không chứa SQL hay nghiệp vụ.
import * as memberService from '../services/memberService.js'
import { validateMember } from '../validators/memberValidator.js'
import { parseId } from '../validators/common.js'

export async function list(req, res) {
  res.json(await memberService.listMembers())
}

export async function create(req, res) {
  res.status(201).json(await memberService.createMember(validateMember(req.body)))
}

export async function remove(req, res) {
  await memberService.deleteMember(parseId(req.params.id))
  res.status(204).end()
}
