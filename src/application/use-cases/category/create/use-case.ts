import type { ICategoryRepository } from '@/domain/repositories/category-repository'
import type { CreateCategoryInputDTO, CreateCategoryOutputDTO } from './dto'
import { AlreadyExistsError } from '@/shared/errors/domain-errors'
import { Category } from '@/domain/entities/category'

export class CreateCategoryUseCase {
  constructor(
    private readonly categoryRepo: ICategoryRepository
  ) {}

  async execute(props: CreateCategoryInputDTO): Promise<CreateCategoryOutputDTO> {
    const categoryNameAlreadyTaken = await this.categoryRepo.findByName(props.name)

    if (categoryNameAlreadyTaken) {
      throw new AlreadyExistsError('Name already in use')
    }

    const categoryColorAlreadyTaken = await this.categoryRepo.findByColor(props.color)

    if (categoryColorAlreadyTaken) {
      throw new AlreadyExistsError('Color already in use')
    }

    const category = new Category({
      name: props.name,
      color: props.color
    })

    await this.categoryRepo.create(category)
    return category
  }
}