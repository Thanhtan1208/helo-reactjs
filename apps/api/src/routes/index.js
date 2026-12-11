// Tổng hợp mọi route dưới /api
import { Router } from 'express'
import authRoutes from './authRoutes.js'
import memberRoutes from './memberRoutes.js'
import contactRoutes from './contactRoutes.js'

const router = Router()

router.use('/auth', authRoutes)
router.use('/members', memberRoutes)
router.use('/contacts', contactRoutes)

export default router
