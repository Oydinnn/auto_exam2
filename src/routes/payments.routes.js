import { Router } from 'express'
import paymentsController from '../controllers/payments.controller.js'
const router = Router()

router.get('/payments', paymentsController.GET)
router.post('/payments', paymentsController.POST)


export default router;