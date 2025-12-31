import type { Category } from '@/domain/entities/category'

export interface CreateCategoryInputDTO {
  name: string
  color: string
}

export type CreateCategoryOutputDTO = Category