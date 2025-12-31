import type { Comment } from '../entities/comment'
import type { BaseRepository } from './base-repository'

export interface ICommentRepository extends BaseRepository<Comment> {}