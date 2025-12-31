import { randomUUID } from 'crypto'

export abstract class Entity<TProps> {
  private readonly _id: string
  protected readonly props: TProps

  constructor(props: TProps, id?: string) {
    this._id = id ?? randomUUID()
    this.props = props

    this.validate()
  }
  
  protected abstract validate(): void;

  get id(): string {
    return this._id
  }
}
