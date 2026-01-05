import { Router } from 'express'
import carsController from '../controllers/cars.controller.js'
const router = Router()

router.get('/cars', carsController.GET)
router.get('/cars/:id', carsController.GET_BY_ID)
router.post('/cars', carsController.POST)
router.put('/cars/:id', carsController.PUT)
router.delete('/cars/:id', carsController.DELETE)

export default router;