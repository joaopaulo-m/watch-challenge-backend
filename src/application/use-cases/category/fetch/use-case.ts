import type { ICategoryRepository } from '@/domain/repositories/category-repository'
import type { FetchCategoriesInputDTO, FetchCategoriesOutputDTO } from './dto'

export class FetchCategoriesUseCase {
  constructor(
    private readonly categoryRepo: ICategoryRepository
  ) {}

  async execute(props: FetchCategoriesInputDTO): Promise<FetchCategoriesOutputDTO> {
    const categories = await this.categoryRepo.fetch(props)

    return categories
  }
}