import { Router } from 'express'
import ordersController from '../controllers/orders.controller.js'
const router = Router()

router.get('/orders', ordersController.GET)
router.get('/orders/:id', ordersController.GET_BY_ID)
router.post('/orders', ordersController.POST)
router.put('/orders/:id', ordersController.PUT)
router.delete('/orders/:id', ordersController.DELETE)

export default router;