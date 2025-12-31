import type { Task } from '@/domain/entities/task'
import type { ITaskRepository } from '@/domain/repositories/task-repository'

export class InMemoryTaskRepository implements ITaskRepository {
  public tasks: Task[] = []

  async findById(id: string): Promise<Task | null> {
    const task = this.tasks.find(t => t.id === id)

    if (task) return task
    return null
  }

  async findAll(): Promise<Task[]> {
    return this.tasks
  }

  async create(entity: Task): Promise<void> {
    this.tasks.push(entity)
  }

  async update(entity: Task): Promise<void> {
    const index = this.tasks.findIndex(t => t.id === entity.id)

    if (index !== -1) {
      this.tasks[index] = entity
    }
  }

  async delete(id: string): Promise<void> {
    const index = this.tasks.findIndex(t => t.id === id)

    if (index !== -1) {
      this.tasks.splice(index, 1)
    }
  }
}