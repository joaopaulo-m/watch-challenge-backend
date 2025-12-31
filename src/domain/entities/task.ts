import { Entity } from '@/shared/types/entity'
import type { Category } from './category'
import type { User } from './user'
import { NotFoundError, ValidationError } from '@/shared/errors/domain-errors'
import type { Subtask } from './subtask'
import type { Comment } from './comment'

interface TaskProps {
  name: string
  description: string
  dueDate: Date
  category: Category
  users: User[]
  subtasks: Subtask[]
  comments: Comment[]
}

export class Task extends Entity<TaskProps> {
  constructor(props: TaskProps, id?: string) {
    super(props, id)
  }

  protected validate(): void {
    if (this.props.name.length <= 1) {
      throw new ValidationError('Name too short')
    }
    
    if (this.props.description.length <= 1) {
      throw new ValidationError('Description too short')
    }

    const uniqueUsers = new Set(this.props.users)
    if (uniqueUsers.size !== this.props.users.length) {
      throw new ValidationError('Duplicated users')
    }
  }

  get name() {
    return this.props.name
  }

  get description() {
    return this.props.description
  }

  get dueDate() {
    return this.props.dueDate
  }

  get category() {
    return this.props.category
  }

  get users() {
    return this.props.users
  }

  get subtasks() {
    return this.props.subtasks
  }
  
  get comments() {
    return this.props.comments
  }

  public updateName(name: string) {
    this.props.name = name

    this.validate()
  }

  public updateDescription(description: string) {
    this.props.description = description

    this.validate()
  }

  public updateDueDate(dueDate: Date) {
    this.props.dueDate = dueDate

    this.validate()
  }

  public updateCategory(category: Category) {
    this.props.category = category

    this.validate()
  }

  public addUser(user: User) {
    this.props.users.push(user)

    this.validate()
  }

  public removeUser(userId: string) {
    const index = this.users.findIndex(user => user.id === userId)

    if (index === -1) {
      throw new NotFoundError('User')
    }

    this.users.splice(index, 1)
  }
}