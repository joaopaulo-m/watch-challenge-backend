import { FetchCategoriesUseCase } from '@/application/use-cases/category/fetch/use-case'
import { PrismaCategoryRepository } from '@/infrastructure/database/repositories/category'
import { FetchCategoriesController } from '@/presentation/controllers/category/fetch'

export const makeFetchCategoriesController = () => {
  const categoryRepo = new PrismaCategoryRepository()
  const useCase = new FetchCategoriesUseCase(categoryRepo)
  return new FetchCategoriesController(useCase)
}