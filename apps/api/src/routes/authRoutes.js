import { Router } from 'express'
import * as authController from '../controllers/authController.js'
import { requireAuth } from '../middlewares/requireAuth.js'
import { rateLimit } from '../middlewares/rateLimit.js'

const router = Router()

router.post('/login', rateLimit({ max: 10, windowMs: 15 * 60 * 1000 }), authController.login)
router.post('/logout', authController.logout)
router.get('/me', requireAuth, authController.me)

export default router
