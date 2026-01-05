import { Router } from 'express'
import customerController from '../controllers/customers.controller.js'
const router = Router()

router.get('/customers', customerController.GET)
router.get('/customers/:id', customerController.GET_BY_ID)
router.post('/customers', customerController.POST)
router.put('/customers/:id', customerController.PUT)
router.delete('/customers/:id', customerController.DELETE)

export default router;