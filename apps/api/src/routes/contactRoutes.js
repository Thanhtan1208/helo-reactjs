import { Router } from 'express'
import * as contactController from '../controllers/contactController.js'
import { requireAuth } from '../middlewares/requireAuth.js'
import { rateLimit } from '../middlewares/rateLimit.js'

const router = Router()

router.post('/', rateLimit({ max: 5, windowMs: 10 * 60 * 1000 }), contactController.create) // công khai, chống spam
router.get('/', requireAuth, contactController.list)
router.get('/count', requireAuth, contactController.count)
router.delete('/:id', requireAuth, contactController.remove)

export default router
