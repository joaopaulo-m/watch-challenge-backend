import { Comment } from '@/domain/entities/comment'
import { EXAMPLE_UUID } from '@/shared/utils/is-uuid'

export const makeComment = (props?: Partial<Comment>) => new Comment({
  taskId: EXAMPLE_UUID,
  userId: EXAMPLE_UUID,
  content: 'We need to finish at least until next week',
  createdAt: new Date(),
  ...props
})