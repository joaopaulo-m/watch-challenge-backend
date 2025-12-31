import type { Category } from '@/domain/entities/category'
import type { ICategoryRepository } from '@/domain/repositories/category-repository'
import { prisma } from '../client'
import { CategoryMapper } from '../mappers/category-mapper'
import type { FetchCategoriesInputDTO } from '@/application/use-cases/category/fetch/dto'

export class PrismaCategoryRepository implements ICategoryRepository {
  async findById(id: string): Promise<Category | null> {
    const category = await prisma.category.findUnique({
      where: {
        id
      }
    })

    if (category) return CategoryMapper.toDomain(category)
    return null
  }

  async findByName(name: string): Promise<Category | null> {
    const category = await prisma.category.findFirst({
      where: {
        name
      }
    })

    if (category) return CategoryMapper.toDomain(category)
    return null
  }

  async findByColor(color: string): Promise<Category | null> {
    const category = await prisma.category.findFirst({
      where: {
        color
      }
    })

    if (category) return CategoryMapper.toDomain(category)
    return null
  }

  async findAll(): Promise<Category[]> {
    const categories = await prisma.category.findMany()

    return categories.map(CategoryMapper.toDomain)
  }

  async fetch(props: FetchCategoriesInputDTO): Promise<Category[]> {
    const categories = await prisma.category.findMany({
      where: props.name ? {
        name: {
          contains: props.name,
          mode: 'insensitive'
        }
      } : undefined
    })

    return categories.map(CategoryMapper.toDomain)
  }

  async create(entity: Category): Promise<void> {
    await prisma.category.create({
      data: { ...CategoryMapper.toPersistence(entity) }
    })
  }

  async update(entity: Category): Promise<void> {
    const { id, ...data } = CategoryMapper.toPersistence(entity)

    await prisma.category.update({
      where: {
        id
      },
      data
    })
  }

  async delete(id: string): Promise<void> {
    await prisma.category.delete({
      where: {
        id
      }
    })
  }
}