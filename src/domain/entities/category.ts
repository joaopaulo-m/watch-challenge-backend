import { ValidationError } from '@/shared/errors/domain-errors'
import { Entity } from '@/shared/types/entity'

interface CategoryProps {
  name: string
  color: string
}

export class Category extends Entity<CategoryProps> {
  constructor(props: CategoryProps, id?: string) {
    super(props, id)
  }

  protected validate(): void {
    if (this.props.name.length <= 1) {
      throw new ValidationError('Name too short')
    }

    if (
      !this.props.color.includes('#') ||
      this.props.color.length !== 7
    ) {
      throw new ValidationError('Invalid color')
    }
  }

  get name() {
    return this.props.name
  }

  get color() {
    return this.props.color
  }

  public updateName(name: string) {
    this.props.name = name

    this.validate()
  }

  public updateColor(color: string) {
    this.props.color = color
    
    this.validate()
  }
}