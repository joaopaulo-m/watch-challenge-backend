import type { ICategoryRepository } from '@/domain/repositories/category-repository'
import type { UpdateCategoryInputDTO, UpdateCategoryOutputDTO } from './dto'
import { NotFoundError } from '@/shared/errors/domain-errors'

export class UpdateCategoryUseCase {
  constructor(
    private readonly categoryRepo: ICategoryRepository
  ) {}

  async execute(props: UpdateCategoryInputDTO): Promise<UpdateCategoryOutputDTO> {
    const category = await this.categoryRepo.findById(props.categoryId)

    if (!category) {
      throw new NotFoundError('Category')
    }

    if (props.name) {
      category.updateName(props.name)
    }

    if (props.color) {
      category.updateColor(props.color)
    }

    await this.categoryRepo.update(category)
    return category
  }
}