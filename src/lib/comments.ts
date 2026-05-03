"use server"

import { Post } from "@/app/generated/prisma/client"
import prisma from "./prisma"

export async function getCommentsForPost(
  postId: Post["id"],
  limit = 3,
  offset = 0
) {
  const comments = await prisma.comment.findMany({
    where: { postId: postId },
    take: limit,
    skip: offset,
    orderBy: {
      createdAt: "desc",
    },
  })

  if (comments.length < 0) return []

  return comments
}
