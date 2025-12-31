import { describe, beforeEach, it, expect } from 'vitest'

import { InMemoryCategoryRepository } from '__tests__/repositories/in-memory-category'
import { Category } from '@/domain/entities/category'
import { makeCategory } from '__tests__/factories/entities/category'
import { AlreadyExistsError } from '@/shared/errors/domain-errors'
import { CreateCategoryUseCase } from '@/application/use-cases/category/create/use-case'

describe('CreateCategoryUseCase', () => {
  let categoryRepository: InMemoryCategoryRepository
  let sut: CreateCategoryUseCase

  beforeEach(() => {
    categoryRepository = new InMemoryCategoryRepository()
    sut = new CreateCategoryUseCase(categoryRepository)
  })

  it('should be able to create category', async () => {
    const result = await sut.execute({
      name: 'Marketing',
      color: '#000000'
    })

    expect(result).toBeInstanceOf(Category)
    expect(categoryRepository.categories).toHaveLength(1)
  })

  it('should throw if category name already taken', async () => {
    const category = makeCategory({ name: 'Marketing' })
    categoryRepository.categories.push(category)

    await expect(
      sut.execute({
        name: 'Marketing',
        color: '#FFFFFF'
      })
    ).rejects.toThrow(new AlreadyExistsError('Name already in use'))
  })

  it('should throw if category color already taken', async () => {
    const category = makeCategory({ name: 'Operations', color: '#FFFFFF' })
    categoryRepository.categories.push(category)

    await expect(
      sut.execute({
        name: 'Marketing',
        color: '#FFFFFF'
      })
    ).rejects.toThrow(new AlreadyExistsError('Color already in use'))
  })
})