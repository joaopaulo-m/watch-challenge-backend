import { describe, beforeEach, it, expect } from 'vitest'

import { UpdateTaskUseCase } from '@/application/use-cases/task/update/use-case'
import { InMemoryCategoryRepository } from '__tests__/repositories/in-memory-category'
import { InMemoryTaskRepository } from '__tests__/repositories/in-memory-task'
import { makeCategory } from '__tests__/factories/entities/category'
import { makeTask } from '__tests__/factories/entities/task'
import { Task } from '@/domain/entities/task'
import { NotFoundError } from '@/shared/errors/domain-errors'

describe('UpdateTaskUseCase', () => {
  let taskRepository: InMemoryTaskRepository
  let categoryRepository: InMemoryCategoryRepository
  let sut: UpdateTaskUseCase

  beforeEach(() => {
    taskRepository = new InMemoryTaskRepository()
    categoryRepository = new InMemoryCategoryRepository()
    sut = new UpdateTaskUseCase(taskRepository, categoryRepository)
  })

  it('should be able to update task name', async () => {
    const category = makeCategory()
    const task = makeTask({ name: 'Old task name', category })
    categoryRepository.categories.push(category)
    taskRepository.tasks.push(task)

    const result = await sut.execute({
      taskId: task.id,
      name: 'New task name' 
    })

    expect(result).toBeInstanceOf(Task)
    expect(result.name).toBe('New task name')
    expect(taskRepository.tasks[0]?.name).toBe('New task name')
  })

  it('should not be able to update if task not found by id', async () => {
    const category = makeCategory()
    const task = makeTask({ category })
    categoryRepository.categories.push(category)
    taskRepository.tasks.push(task)

    await expect(
      sut.execute({
        taskId: 'invalid-task-id',
        name: 'New task name'
      })
    ).rejects.toThrow(new NotFoundError('Task'))
  })

  it('should be able to update task description', async () => {
    const category = makeCategory()
    const task = makeTask({ description: 'Old task description', category })
    categoryRepository.categories.push(category)
    taskRepository.tasks.push(task)

    const result = await sut.execute({
      taskId: task.id,
      description: 'New task description' 
    })

    expect(result).toBeInstanceOf(Task)
    expect(result.description).toBe('New task description')
    expect(taskRepository.tasks[0]?.description).toBe('New task description')
  })

  it('should be able to update task dueDate', async () => {
    const category = makeCategory()
    const task = makeTask({ dueDate: new Date(), category })
    categoryRepository.categories.push(category)
    taskRepository.tasks.push(task)

    const result = await sut.execute({
      taskId: task.id,
      dueDate: new Date(2099, 1, 1)
    })

    expect(result).toBeInstanceOf(Task)
    expect(result.dueDate).toEqual(new Date(2099, 1, 1))
    expect(taskRepository.tasks[0]?.dueDate).toEqual(new Date(2099, 1, 1))
  })

  it('should be able to update task category', async () => {
    const category = makeCategory()
    const newCategory = makeCategory()
    const task = makeTask({ dueDate: new Date(), category })
    categoryRepository.categories.push(category, newCategory)
    taskRepository.tasks.push(task)

    const result = await sut.execute({
      taskId: task.id,
      categoryId: newCategory.id
    })

    expect(result).toBeInstanceOf(Task)
    expect(result.category.id).toBe(newCategory.id)
    expect(taskRepository.tasks[0]?.category.id).toBe(newCategory.id)
  })

  it('should throw if category not found by id', async () => {
    const category = makeCategory()
    const newCategory = makeCategory()
    const task = makeTask({ dueDate: new Date(), category })
    categoryRepository.categories.push(category, newCategory)
    taskRepository.tasks.push(task)

    await expect(
      sut.execute({
        taskId: task.id,
        categoryId: 'invalid-category-id'
      })
    ).rejects.toThrow(new NotFoundError('Category'))
  })
})