import type { Comment } from '@/domain/entities/comment'
import type { ICommentRepository } from '@/domain/repositories/comment-repository'
import { prisma } from '../client'
import { CommentMapper } from '../mappers/comment-mapper'

export class PrismaCommentRepository implements ICommentRepository {
  async findById(id: string): Promise<Comment | null> {
    const comment = await prisma.comment.findUnique({
      where: {
        id
      }
    })

    if (comment) return CommentMapper.toDomain(comment)
    return null
  }

  async findAll(): Promise<Comment[]> {
    const comments = await prisma.comment.findMany()

    return comments.map(CommentMapper.toDomain)
  }

  async create(entity: Comment): Promise<void> {
    await prisma.comment.create({
      data: {
        ...CommentMapper.toPersistence(entity)
      }
    })
  }

  async update(entity: Comment): Promise<void> {
    const { id, content } = CommentMapper.toPersistence(entity)

    await prisma.comment.update({
      where: {
        id
      },
      data: {
        content
      }
    })
  }

  async delete(id: string): Promise<void> {
    await prisma.comment.delete({
      where: {
        id
      }
    })
  }
}