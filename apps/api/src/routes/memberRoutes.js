import { Router } from 'express'
import * as memberController from '../controllers/memberController.js'
import { requireAuth } from '../middlewares/requireAuth.js'

const router = Router()

router.get('/', memberController.list) // công khai: client xem được
router.post('/', requireAuth, memberController.create) // chỉ admin
router.delete('/:id', requireAuth, memberController.remove) // chỉ admin

export default router
