import { CreateCategoryUseCase } from '@/application/use-cases/category/create/use-case'
import { PrismaCategoryRepository } from '@/infrastructure/database/repositories/category'
import { CreateCategoryController } from '@/presentation/controllers/category/create'

export const makeCreateCategoryController = () => {
  const categoryRepo = new PrismaCategoryRepository()
  const useCase = new CreateCategoryUseCase(categoryRepo)
  return new CreateCategoryController(useCase)
}