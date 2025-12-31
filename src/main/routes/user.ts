import { Router, type Request, type Response } from 'express'

import { generalRateLimiter } from '../middlewares/rate-limit'
import { authMiddleware } from '../middlewares/auth-middleware'

import { makeUpdateUserController } from '../factories/user/update'
import { makeDeleteUserController } from '../factories/user/delete'
import { makeGetUserByIdController } from '../factories/user/get-by-id'

const router: Router = Router()

router.use(authMiddleware)
router.use(generalRateLimiter)

router.patch('/users', async (req: Request, res: Response) => {
  const controller = makeUpdateUserController()
  const {
    name,
    email 
  } = req.body

  const { statusCode, body } = await controller.handle({ 
    user_id: req.user.account_id,
    name,
    email
  })
  res.status(statusCode).json(body)
})

router.delete('/users', async (req: Request, res: Response) => {
  const controller = makeDeleteUserController()

  const { statusCode, body } = await controller.handle({ 
    user_id: req.user.account_id
  })
  res.status(statusCode).json(body)
})

router.get('/users/:user_id', async (req: Request, res: Response) => {
  const { user_id } = req.params
  const controller = makeGetUserByIdController()

  const { statusCode, body } = await controller.handle({ 
    user_id: user_id || ''
  })
  res.status(statusCode).json(body)
})

export { router as userRoutes }