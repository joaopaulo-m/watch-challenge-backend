import type { Category } from '@/domain/entities/category'

export interface CategoryOutputDTO {
  id: string
  name: string
  color: string
}

export class CategoryPresenter {
  static toDTO(category: Category) {
    return {
      id: category.id,
      name: category.name,
      color: category.color
    }
  }
}