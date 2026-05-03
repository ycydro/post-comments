"use server"

import { Button } from "@/components/ui/button"
import type { Comment } from "@/generated/prisma/client"

interface CommentsListProps {
  comments: Comment[]
}

const CommentsList = async ({ comments }: CommentsListProps) => {
  return (
    <ul className="mt-3 space-y-1">
      {comments.length > 0 &&
        comments.map((comment) => (
          <div key={`comment-${comment.id}`} className="flex gap-1">
            <div className="w-full text-blue-500">{comment.comment}</div>
          </div>
        ))}
    </ul>
  )
}

export default CommentsList
