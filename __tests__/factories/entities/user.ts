import { User } from '@/domain/entities/user'

export const makeUser = (props?: Partial<User>) => new User({
  name: 'John Doe',
  email: 'john@email.com',
  password: 'secret',
  ...props
})