import { describe, beforeEach, it, expect } from 'vitest'

import { InMemoryCategoryRepository } from '__tests__/repositories/in-memory-category'
import { Category } from '@/domain/entities/category'
import { makeCategory } from '__tests__/factories/entities/category'
import { NotFoundError } from '@/shared/errors/domain-errors'
import { UpdateCategoryUseCase } from '@/application/use-cases/category/update/use-case'

describe('UpdateCategoryUseCase', () => {
  let categoryRepository: InMemoryCategoryRepository
  let sut: UpdateCategoryUseCase

  beforeEach(() => {
    categoryRepository = new InMemoryCategoryRepository()
    sut = new UpdateCategoryUseCase(categoryRepository)
  })

  it('should be able to update category name if id is valid', async () => {
    const category = makeCategory({ name: 'Marketing' })
    categoryRepository.categories.push(category)

    const result = await sut.execute({
      categoryId: category.id,
      name: 'Operations'
    })

    expect(result).toBeInstanceOf(Category)
    expect(result.name).toBe('Operations')
    expect(categoryRepository.categories[0]?.name).toBe('Operations')
  })

  it('should be able to update category color if id is valid', async () => {
    const category = makeCategory({ name: 'Marketing', color: '#FFFFFF' })
    categoryRepository.categories.push(category)

    const result = await sut.execute({
      categoryId: category.id,
      color: '#000000'
    })

    expect(result).toBeInstanceOf(Category)
    expect(result.color).toBe('#000000')
    expect(categoryRepository.categories[0]?.color).toBe('#000000')
  })

  it('should throw if category id is not valid', async () => {
    const category = makeCategory({ name: 'Marketing', color: '#FFFFFF' })
    categoryRepository.categories.push(category)

    await expect(
      sut.execute({
        categoryId: 'invalid-id',
        name: 'Operations',
        color: '#000000'
      })
    ).rejects.toThrow(new NotFoundError('Category'))
  })
})