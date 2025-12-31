import { Router, type Request, type Response } from 'express'

import { generalRateLimiter } from '../middlewares/rate-limit'
import { authMiddleware } from '../middlewares/auth-middleware'

import { makeCreateCommentController } from '../factories/comment/create'
import { makeDeleteCommentController } from '../factories/comment/delete'

const router: Router = Router()

router.use(authMiddleware)
router.use(generalRateLimiter)

router.post('/tasks/:task_id/comments', async (req: Request, res: Response) => {
  const controller = makeCreateCommentController()
  const { task_id } = req.params
  const { content } = req.body

  const { statusCode, body } = await controller.handle({ 
    task_id: task_id || '',
    user_id: req.user.account_id,
    content
  })
  res.status(statusCode).json(body)
})

router.delete('/tasks/comments/:comment_id', async (req: Request, res: Response) => {
  const controller = makeDeleteCommentController()
  const { comment_id } = req.params

  const { statusCode, body } = await controller.handle({ 
    user_id: req.user.account_id,
    comment_id: comment_id || ''
  })
  res.status(statusCode).json(body)
})

export { router as commentRoutes }