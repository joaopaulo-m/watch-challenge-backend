import type { Category } from '@/domain/entities/category'
import type { ICategoryRepository } from '@/domain/repositories/category-repository'

export class InMemoryCategoryRepository implements ICategoryRepository {
  public categories: Category[] = []

  async findById(id: string): Promise<Category | null> {
    const category = this.categories.find(c => c.id === id)

    if (category) return category
    return null
  }

  async findByName(name: string): Promise<Category | null> {
    const category = this.categories.find(c => c.name === name)

    if (category) return category
    return null
  }

  async findByColor(color: string): Promise<Category | null> {
    const category = this.categories.find(c => c.color === color)

    if (category) return category
    return null
  }

  async findAll(): Promise<Category[]> {
    return this.categories
  }

  async fetch() {
    return this.categories
  }

  async create(entity: Category): Promise<void> {
    this.categories.push(entity)
  }

  async update(entity: Category): Promise<void> {
    const index = this.categories.findIndex(c => c.id === entity.id)

    if (index !== -1) {
      this.categories[index] = entity
    }
  }

  async delete(id: string): Promise<void> {
    const index = this.categories.findIndex(c => c.id === id)

    if (index !== -1) {
      this.categories.splice(index, 1)
    }
  }
}