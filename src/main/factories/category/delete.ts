import { DeleteCategoryUseCase } from '@/application/use-cases/category/delete/use-case'
import { PrismaCategoryRepository } from '@/infrastructure/database/repositories/category'
import { DeleteCategoryController } from '@/presentation/controllers/category/delete'

export const makeDeleteCategoryController = () => {
  const categoryRepo = new PrismaCategoryRepository()
  const useCase = new DeleteCategoryUseCase(categoryRepo)
  return new DeleteCategoryController(useCase)
}