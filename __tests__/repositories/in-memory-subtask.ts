import type { Subtask } from '@/domain/entities/subtask'
import type { ISubtaskRepository } from '@/domain/repositories/subtask-repository'

export class InMemorySubtaskRepository implements ISubtaskRepository {
  public subtasks: Subtask[] = []

  async findById(id: string): Promise<Subtask | null> {
    const subtask = this.subtasks.find(s => s.id === id)

    if (subtask) return subtask
    return null
  }

  async findAll(): Promise<Subtask[]> {
    return this.subtasks
  }

  async create(entity: Subtask): Promise<void> {
    this.subtasks.push(entity)
  }

  async update(entity: Subtask): Promise<void> {
    const index = this.subtasks.findIndex(s => s.id === entity.id)

    if (index !== -1) {
      this.subtasks[index] = entity
    }
  }

  async delete(id: string): Promise<void> {
    const index = this.subtasks.findIndex(s => s.id === id)

    if (index !== -1) {
      this.subtasks.splice(index, 1)
    }
  }
}