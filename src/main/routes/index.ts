import { Router, type Request, type Response } from 'express'

import { authRoutes } from './auth'
import { categoryRoutes } from './category'
import { commentRoutes } from './comment'
import { subtaskRoutes } from './subtask'
import { taskRoutes } from './task'
import { userRoutes } from './user'
import { dashboardRoutes } from './dashboard'

const router: Router = Router()

router.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  })
})

router.use(authRoutes)
router.use(categoryRoutes)
router.use(commentRoutes)
router.use(subtaskRoutes)
router.use(taskRoutes)
router.use(userRoutes)
router.use(dashboardRoutes)

export { router as routes }