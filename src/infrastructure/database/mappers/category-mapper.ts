import { Category } from '@/domain/entities/category'

export type PersistenceCategory = {
  id: string
  name: string
  color: string
}

export class CategoryMapper {
  static toDomain(raw: PersistenceCategory): Category {
    return new Category({
      name: raw.name,
      color: raw.color
    }, raw.id)
  }

  static toPersistence(domain: Category): PersistenceCategory {
    return {
      id: domain.id,
      name: domain.name,
      color: domain.color
    }
  }
}