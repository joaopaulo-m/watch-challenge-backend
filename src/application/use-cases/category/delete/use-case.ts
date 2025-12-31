import type { ICategoryRepository } from '@/domain/repositories/category-repository'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class DeleteCategoryUseCase {
  constructor(
    private readonly categoryRepo: ICategoryRepository
  ) {}

  async execute(categoryId: string): Promise<void> {
    const category = await this.categoryRepo.findById(categoryId)

    if (!category) {
      throw new NotFoundError('Category')
    }

    await this.categoryRepo.delete(categoryId)
  }
}