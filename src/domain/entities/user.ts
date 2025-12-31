import { ValidationError } from '@/shared/errors/domain-errors'
import { Entity } from '@/shared/types/entity'

interface UserProps {
  name: string
  email: string
  password: string
}

export class User extends Entity<UserProps> {
  constructor(props: UserProps, id?: string) {
    super(props, id)
  }

  protected validate(): void {
    if (this.props.name.length <= 1) {
      throw new ValidationError('Invalid name')
    }

    if (
      this.props.email.length <= 1 ||
      !this.props.email.includes('@')
    ) {
      throw new ValidationError('Invalid e-mail')
    }

    if (this.props.password.length <= 4) {
      throw new ValidationError('Password too weak')
    }
  }

  get name() {
    return this.props.name
  }

  get email() {
    return this.props.email
  }

  get password() {
    return this.props.password
  }

  public updateName(name: string) {
    this.props.name = name

    this.validate()
  }

  public updateEmail(email: string) {
    this.props.email = email

    this.validate()
  }

  public updatePassword(password: string) {
    this.props.password = password

    this.validate()
  }
}