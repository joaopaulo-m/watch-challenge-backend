import type { Category } from '@/domain/entities/category'

export interface UpdateCategoryInputDTO {
  categoryId: string
  name?: string
  color?: string
}

export type UpdateCategoryOutputDTO = Category