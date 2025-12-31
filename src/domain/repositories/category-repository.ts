import type { FetchCategoriesInputDTO } from '@/application/use-cases/category/fetch/dto'
import type { Category } from '../entities/category'
import type { BaseRepository } from './base-repository'

export interface ICategoryRepository extends BaseRepository<Category> {
  findByName: (name: string) => Promise<Category | null>
  findByColor: (color: string) => Promise<Category | null>
  fetch: (props: FetchCategoriesInputDTO) => Promise<Category[]>
}