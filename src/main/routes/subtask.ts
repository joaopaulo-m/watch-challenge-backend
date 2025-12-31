import { Router, type Request, type Response } from 'express'

import { generalRateLimiter } from '../middlewares/rate-limit'
import { authMiddleware } from '../middlewares/auth-middleware'

import { makeCreateSubtaskController } from '../factories/subtask/create'
import { makeUpdateSubtaskTitleController } from '../factories/subtask/update-title'
import { makeToggleSubtaskCompleteController } from '../factories/subtask/toggle-complete'
import { makeDeleteSubtaskController } from '../factories/subtask/delete'

const router: Router = Router()

router.use(authMiddleware)
router.use(generalRateLimiter)

router.post('/tasks/:task_id/subtasks', async (req: Request, res: Response) => {
  const controller = makeCreateSubtaskController()
  const { task_id } = req.params
  const { title } = req.body

  const { statusCode, body } = await controller.handle({ 
    task_id: task_id || '',
    title
  })
  res.status(statusCode).json(body)
})

router.post('/tasks/subtasks/:subtask_id/toggle-complete', async (req: Request, res: Response) => {
  const controller = makeToggleSubtaskCompleteController()
  const { subtask_id } = req.params

  const { statusCode, body } = await controller.handle({ 
    subtask_id: subtask_id || '',
  })
  res.status(statusCode).json(body)
})

router.patch('/tasks/subtasks/:subtask_id', async (req: Request, res: Response) => {
  const controller = makeUpdateSubtaskTitleController()
  const { subtask_id } = req.params
  const { title } = req.body

  const { statusCode, body } = await controller.handle({ 
    subtask_id: subtask_id || '',
    title
  })
  res.status(statusCode).json(body)
})

router.delete('/tasks/subtasks/:subtask_id', async (req: Request, res: Response) => {
  const controller = makeDeleteSubtaskController()
  const { subtask_id } = req.params

  const { statusCode, body } = await controller.handle({ 
    subtask_id: subtask_id || '',
  })
  res.status(statusCode).json(body)
})

export { router as subtaskRoutes }