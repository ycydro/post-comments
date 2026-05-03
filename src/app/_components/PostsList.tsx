"use server"

import prisma from "@/lib/prisma"
import Post from "./Post"

const PostsList = async () => {
  const posts = await prisma.post.findMany({
    include: {
      comments: {
        take: 3,
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  })
  return (
    <ul className="space-y-4">
      {posts.length > 0 &&
        posts.map((post) => <Post key={`post-${post.id}`} post={post} />)}
    </ul>
  )
}

export default PostsList
