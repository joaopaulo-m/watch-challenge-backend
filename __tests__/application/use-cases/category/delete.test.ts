import { describe, beforeEach, it, expect } from 'vitest'

import { InMemoryCategoryRepository } from '__tests__/repositories/in-memory-category'
import { makeCategory } from '__tests__/factories/entities/category'
import { NotFoundError } from '@/shared/errors/domain-errors'
import { DeleteCategoryUseCase } from '@/application/use-cases/category/delete/use-case'

describe('DeleteCategoryUseCase', () => {
  let categoryRepository: InMemoryCategoryRepository
  let sut: DeleteCategoryUseCase

  beforeEach(() => {
    categoryRepository = new InMemoryCategoryRepository()
    sut = new DeleteCategoryUseCase(categoryRepository)
  })

  it('should be able to delete category', async () => {
    const category = makeCategory()
    categoryRepository.categories.push(category)

    await sut.execute(category.id)

    expect(categoryRepository.categories).toHaveLength(0)
  })

  it('should throw if category not found by id', async () => {
    const category = makeCategory()
    categoryRepository.categories.push(category)

    await expect(
      sut.execute('invalid-category-id')
    ).rejects.toThrow(new NotFoundError('Category'))
  })
})