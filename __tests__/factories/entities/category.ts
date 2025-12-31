import { Category } from '@/domain/entities/category'

export const makeCategory = (props?: Partial<Category>): Category => {
  return new Category({
    name: 'Marketing',
    color: '#000000',
    ...props
  })
}