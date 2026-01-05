import express from 'express'
import { carsRouter, customersRouter, ordersRouter, paymentsRouter } from './routes/index.routes.js'

import { config } from 'dotenv'
config()

const app = express()
app.use(express.json())

app.use(carsRouter)
app.use(customersRouter)
app.use(ordersRouter)
app.use(paymentsRouter)

app.listen(process.env.PORT, ()=> console.log('server is running on port:', process.env.PORT))