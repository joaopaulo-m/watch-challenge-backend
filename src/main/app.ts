import express, { type Application } from 'express'
import helmet from 'helmet'
import cors from 'cors'
import 'dotenv/config'
import swaggerUi from 'swagger-ui-express'

import { routes } from './routes'
import { errorHandler } from './middlewares/error-handler'
import { openapiDocument } from '@/infrastructure/services/docs/openapi'

const app: Application = express()

app.use(helmet())

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
}))

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`, req.body)
    next()
  })
}

// Rotas
app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument))

app.use('/api/v1', routes)

app.get('/', (req, res) => {
  res.json({
    message: 'Task Manager API',
    version: '1.0.0',
    docs: '/api/v1/docs',
  })
})

app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    code: 'NOT_FOUND',
    message: `Route ${req.method} ${req.path} not found`,
  })
})

// Error handler
app.use(errorHandler)

export { app }