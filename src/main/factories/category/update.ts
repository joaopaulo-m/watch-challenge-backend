import { UpdateCategoryUseCase } from '@/application/use-cases/category/update/use-case'
import { PrismaCategoryRepository } from '@/infrastructure/database/repositories/category'
import { UpdateCategoryController } from '@/presentation/controllers/category/update'

export const makeUpdateCategoryController = () => {
  const categoryRepo = new PrismaCategoryRepository()
  const useCase = new UpdateCategoryUseCase(categoryRepo)
  return new UpdateCategoryController(useCase)
}