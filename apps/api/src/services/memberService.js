// Service = nghiệp vụ. Không biết req/res, không viết SQL → dễ test, dễ dùng lại.
import * as memberRepository from '../repositories/memberRepository.js'
import { HttpError } from '../utils/HttpError.js'

export const listMembers = () => memberRepository.findAll()

export const createMember = (member) => memberRepository.create(member)

export async function deleteMember(id) {
  if (!(await memberRepository.remove(id))) throw new HttpError(404, 'Không tìm thấy thành viên')
}
