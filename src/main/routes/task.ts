import { Router, type Request, type Response } from 'express'

import { generalRateLimiter } from '../middlewares/rate-limit'
import { authMiddleware } from '../middlewares/auth-middleware'

import { makeCreateTaskController } from '../factories/task/create'
import { makeAssignTaskController } from '../factories/task/assign'
import { makeUnassignTaskController } from '../factories/task/unassign'
import { makeUpdateTaskController } from '../factories/task/update'
import { makeDeleteTaskController } from '../factories/task/delete'
import { makeGetTaskByIdController } from '../factories/task/get-by-id'
import { makeFetchTasksController } from '../factories/task/fetch'

const router: Router = Router()

router.use(authMiddleware)
router.use(generalRateLimiter)

router.post('/tasks', async (req: Request, res: Response) => {
  const controller = makeCreateTaskController()
  const {
    category_id,
    name,
    description,
    due_date  
  } = req.body

  const { statusCode, body } = await controller.handle({ 
    category_id,
    name,
    description,
    due_date
  })
  res.status(statusCode).json(body)
})

router.post('/tasks/:task_id/assign', async (req: Request, res: Response) => {
  const controller = makeAssignTaskController()
  const { task_id } = req.params

  const { statusCode, body } = await controller.handle({ 
    task_id: task_id || '',
    user_id: req.user.account_id
  })
  res.status(statusCode).json(body)
})

router.post('/tasks/:task_id/unassign', async (req: Request, res: Response) => {
  const controller = makeUnassignTaskController()
  const { task_id } = req.params

  const { statusCode, body } = await controller.handle({ 
    task_id: task_id || '',
    user_id: req.user.account_id
  })
  res.status(statusCode).json(body)
})

router.patch('/tasks/:task_id', async (req: Request, res: Response) => {
  const controller = makeUpdateTaskController()
  const { task_id } = req.params
  const {
    category_id,
    name,
    description,
    due_date  
  } = req.body

  const { statusCode, body } = await controller.handle({
    task_id: task_id || '',
    category_id,
    name,
    description,
    due_date
  })
  res.status(statusCode).json(body)
})

router.delete('/tasks/:task_id', async (req: Request, res: Response) => {
  const controller = makeDeleteTaskController()
  const { task_id } = req.params

  const { statusCode, body } = await controller.handle({
    task_id: task_id || '',
  })
  res.status(statusCode).json(body)
})

router.get('/tasks', async (req: Request, res: Response) => {
  const controller = makeFetchTasksController()

  const { statusCode, body } = await controller.handle()
  res.status(statusCode).json(body)
})

router.get('/tasks/:task_id', async (req: Request, res: Response) => {
  const controller = makeGetTaskByIdController()
  const { task_id } = req.params

  const { statusCode, body } = await controller.handle({
    task_id: task_id || '',
  })
  res.status(statusCode).json(body)
})

export { router as taskRoutes }