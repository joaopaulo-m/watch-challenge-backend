import { ValidationError } from '@/shared/errors/domain-errors'
import { Entity } from '@/shared/types/entity'
import { isUUID } from '@/shared/utils/is-uuid'

interface CommentProps {
  taskId: string
  userId: string
  content: string
  createdAt: Date
}

export class Comment extends Entity<CommentProps> {
  constructor(props: CommentProps, id?: string) {
    super(props, id)
  }

  protected validate(): void {
    if (!isUUID(this.props.taskId)) {
      throw new ValidationError('Invalid task')
    }

    if (!isUUID(this.props.userId)) {
      throw new ValidationError('Invalid user')
    }

    if (this.props.content.length <= 1) {
      throw new ValidationError('Content too short')
    }

    if (this.props.content.length >= 90) {
      throw new ValidationError('Content too long')
    }

    if (this.props.createdAt.valueOf() > Date.now()) {
      throw new ValidationError('Invalid created at date')
    }
  }

  get taskId() {
    return this.props.taskId
  }

  get userId() {
    return this.props.userId
  }

  get content() {
    return this.props.content
  }

  get createdAt() {
    return this.props.createdAt
  }
}