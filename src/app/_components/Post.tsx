import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Prisma } from "../generated/prisma/client"
import CommentsList from "./CommentsList"
import { createComment } from "../actions"

type PostWithCommentCount = Prisma.PostGetPayload<{
  include: {
    _count: {
      select: {
        comments: true
      }
    }
  }
}>
interface PostProps {
  post: PostWithCommentCount
}

const Post = ({ post }: PostProps) => {
  return (
    <div className="w-full space-y-5 truncate border border-black/30 p-3">
      <div className="w-full space-y-1">
        <div className="text-xl font-semibold">{post.title}</div>
        <div className="w-full text-xs">{post.content}</div>
      </div>
      <div>
        <form action={createComment} className="flex gap-1">
          <Input
            className="w-full rounded-none"
            name="comment"
            placeholder="Add comment"
          />
          <input type="hidden" name="postId" value={post.id} />
          <Button type="submit">Add</Button>
        </form>
        <CommentsList postId={post.id} commentCount={post._count.comments} />
      </div>
    </div>
  )
}

export default Post
