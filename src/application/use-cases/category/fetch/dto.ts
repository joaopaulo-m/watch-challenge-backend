import type { Category } from '@/domain/entities/category'

export interface FetchCategoriesInputDTO {
  name?: string
}

export type FetchCategoriesOutputDTO = Category[]