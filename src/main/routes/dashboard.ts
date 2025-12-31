import { Router, type Request, type Response } from 'express'

import { generalRateLimiter } from '../middlewares/rate-limit'
import { authMiddleware } from '../middlewares/auth-middleware'

import { makeGetDashboardDataController } from '../factories/dashboard/get-data'

const router: Router = Router()

router.use(authMiddleware)
router.use(generalRateLimiter)

router.get('/dashboards', async (req: Request, res: Response) => {
  const controller = makeGetDashboardDataController()

  const { statusCode, body } = await controller.handle()
  res.status(statusCode).json(body)
})

export { router as dashboardRoutes }