import type { Comment } from '@/domain/entities/comment'
import type { ICommentRepository } from '@/domain/repositories/comment-repository'

export class InMemoryCommentRepository implements ICommentRepository {
  public comments: Comment[] = []

  async findById(id: string): Promise<Comment | null> {
    const comment = this.comments.find(c => c.id === id)

    return comment ?? null
  }

  async findAll(): Promise<Comment[]> {
    return this.comments
  }

  async create(entity: Comment): Promise<void> {
    this.comments.push(entity)
  }
   
  async update(entity: Comment): Promise<void> {
    const index = this.comments.findIndex(c => c.id === entity.id)

    if (index !== -1) {
      this.comments[index] = entity
    }
  }

  async delete(id: string): Promise<void> {
    const index = this.comments.findIndex(c => c.id === id)

    if (index !== -1) {
      this.comments.splice(index, 1)
    }
  }  
}