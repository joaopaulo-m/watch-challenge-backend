import { ValidationError } from '@/shared/errors/domain-errors'
import { Entity } from '@/shared/types/entity'
import { isUUID } from '@/shared/utils/is-uuid'

interface SubtaskProps {
  taskId: string
  title: string
  isCompleted: boolean
}

export class Subtask extends Entity<SubtaskProps> {
  constructor(props: SubtaskProps, id?: string) {
    super(props, id)
  }
  
  protected validate(): void {
    if (!isUUID(this.props.taskId)) {
      throw new ValidationError('Invalid task')
    }

    if (this.props.title.length <= 1) {
      throw new ValidationError('Title too short')
    }
  }

  get taskId() {
    return this.props.taskId
  }

  get title() {
    return this.props.title
  }

  get isCompleted() {
    return this.props.isCompleted
  }

  public updateTitle(title: string) {
    this.props.title = title

    this.validate()
  }

  public toggleIsCompleted() {
    if (this.props.isCompleted === false) {
      this.props.isCompleted = true
    } else {
      this.props.isCompleted = false
    }
  }
}