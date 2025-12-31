import { describe, beforeEach, it, expect } from 'vitest'

import { InMemoryTaskRepository } from '__tests__/repositories/in-memory-task'
import { InMemoryCategoryRepository } from '__tests__/repositories/in-memory-category'
import { CreateTaskUseCase } from '@/application/use-cases/task/create/use-case'
import { makeCategory } from '__tests__/factories/entities/category'
import { NotFoundError } from '@/shared/errors/domain-errors'

describe('CreateTaskUseCase', () => {
  let taskRepository: InMemoryTaskRepository
  let categoryRepository: InMemoryCategoryRepository
  let sut: CreateTaskUseCase

  beforeEach(() => {
    taskRepository = new InMemoryTaskRepository()
    categoryRepository = new InMemoryCategoryRepository()
    sut = new CreateTaskUseCase(taskRepository, categoryRepository)
  })

  it('should be able to create task', async () => {
    const category = makeCategory()
    categoryRepository.categories.push(category)

    const result = await sut.execute({
      name: 'Add feature',
      description: 'Add new feature to application',
      categoryId: category.id,
      dueDate: new Date(2030, 1, 1)
    })

    expect(result.name).toBe('Add feature')
    expect(result.description).toBe('Add new feature to application')
    expect(result.category.id).toBe(category.id)
    expect(result.dueDate).toEqual(new Date(2030, 1, 1))
    expect(taskRepository.tasks).toHaveLength(1)
  })

  it('should throw if task category not found by id', async () => {
    const category = makeCategory()
    categoryRepository.categories.push(category)

    await expect(
      sut.execute({
        categoryId: 'invalid-category-id',
        name: 'Add feature',
        description: 'Add new feature to application',
        dueDate: new Date(2030, 1, 1)
      })
    ).rejects.toThrow(new NotFoundError('Category'))
  })
})