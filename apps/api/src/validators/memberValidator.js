import { LIMITS } from '@hello/shared'
import { text } from './common.js'

export function validateMember(body = {}) {
  return {
    name: text(body.name, { label: 'tên', max: LIMITS.memberName, required: true }),
    task: text(body.task, { label: 'công việc', max: LIMITS.memberTask }),
  }
}
