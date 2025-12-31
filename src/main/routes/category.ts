import { Router, type Request, type Response } from 'express'

import { generalRateLimiter } from '../middlewares/rate-limit'
import { authMiddleware } from '../middlewares/auth-middleware'

import { makeCreateCategoryController } from '../factories/category/create'
import { makeUpdateCategoryController } from '../factories/category/update'
import { makeDeleteCategoryController } from '../factories/category/delete'
import { makeFetchCategoriesController } from '../factories/category/fetch'

const router: Router = Router()

router.use(authMiddleware)
router.use(generalRateLimiter)

router.post('/categories', async (req: Request, res: Response) => {
  const controller = makeCreateCategoryController()
  const { name, color } = req.body

  const { statusCode, body } = await controller.handle({ name, color })
  res.status(statusCode).json(body)
})

router.patch('/categories/:category_id', async (req: Request, res: Response) => {
  const controller = makeUpdateCategoryController()
  const { category_id } = req.params
  const { name, color } = req.body

  const { statusCode, body } = await controller.handle({ category_id: category_id || '', name, color })
  res.status(statusCode).json(body)
})

router.delete('/categories/:category_id', async (req: Request, res: Response) => {
  const controller = makeDeleteCategoryController()
  const { category_id } = req.params

  const { statusCode, body } = await controller.handle({ category_id: category_id || '' })
  res.status(statusCode).json(body)
})

router.get('/categories', async (req: Request, res: Response) => {
  const controller = makeFetchCategoriesController()
  const { name } = req.query

  const { statusCode, body } = await controller.handle({ name: name ? name.toString() : undefined })
  res.status(statusCode).json(body)
})

export { router as categoryRoutes }