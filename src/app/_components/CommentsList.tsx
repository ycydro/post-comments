"use client"

import { useEffect, useState } from "react"
import type { Comment, Post } from "../generated/prisma/client"
import { getCommentsForPost } from "@/lib/comments"
import { Button } from "@/components/ui/button"

interface CommentsListProps {
  postId: Post["id"]
  commentCount: number
}

const LIMIT = 3

const CommentsList = ({ postId, commentCount }: CommentsListProps) => {
  const [comments, setComments] = useState<Comment[]>([])
  const [offset, setOffset] = useState(0)

  const handleShowMore = async () => {
    const newComments = await getCommentsForPost(postId, LIMIT, offset + LIMIT)
    setOffset((prev) => prev + LIMIT)
    setComments((prev) => [...prev, ...newComments])
  }

  async function fetchComments() {
    const comments = await getCommentsForPost(postId, LIMIT, offset)
    setComments(comments)
  }

  useEffect(() => {
    console.log("comment count:", commentCount)
    fetchComments()
  }, [])

  const hasMore = comments.length < commentCount
  return (
    <ul className="mt-3 space-y-1">
      {comments.length > 0 &&
        comments.map((comment) => (
          <div key={`comment-${comment.id}`} className="flex gap-1">
            <div className="w-full text-sm text-blue-500">
              {comment.comment}
            </div>
          </div>
        ))}
      {hasMore && (
        <Button
          variant="ghost"
          onClick={handleShowMore}
          className="w-full border border-amber-500/50 px-4 py-1.5 text-amber-800"
        >
          Show More
        </Button>
      )}
    </ul>
  )
}

export default CommentsList
