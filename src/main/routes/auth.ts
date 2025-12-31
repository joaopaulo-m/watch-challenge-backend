import { Router, type Request, type Response } from 'express'

import { authMiddleware } from '../middlewares/auth-middleware'
import { authRateLimiter } from '../middlewares/rate-limit'

import { makeSignUpController } from '../factories/auth/sign-up'
import { makeAuthenticateUserController } from '../factories/auth/authenticate'
import { makeGetUserByIdController } from '../factories/user/get-by-id'

const router: Router = Router()

router.post('/register', authRateLimiter, async (req: Request, res: Response) => {
  const controller = makeSignUpController()
  const { name, email, password } = req.body

  const { statusCode, body } = await controller.handle({ name, email, password })
  res.status(statusCode).json(body)
})

router.post('/auth', authRateLimiter, async (req: Request, res: Response) => {
  const controller = makeAuthenticateUserController()
  const { email, password } = req.body

  const { statusCode, body } = await controller.handle({ email, password })
  res.status(statusCode).json(body)
})

router.get('/me', authMiddleware, authRateLimiter, async (req: Request, res: Response) => {
  const controller = makeGetUserByIdController()
  const { account_id } = req.user

  const { statusCode, body } = await controller.handle({ user_id: account_id })
  res.status(statusCode).json(body)
})

export { router as authRoutes }