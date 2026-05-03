"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string
  const content = formData.get("content") as string

  if (!title || !content) {
    throw new Error("Cant have an empty field")
  }

  await prisma.post.create({
    data: {
      title,
      content,
    },
  })

  revalidatePath("/")
}

export async function createComment(formData: FormData) {
  const comment = formData.get("comment") as string
  const postId = Number(formData.get("postId"))

  console.log(comment, postId)

  if (!comment || !postId) {
    throw new Error("Cant have an empty field")
  }

  await prisma.comment.create({
    data: {
      comment,
      postId,
    },
  })

  revalidatePath("/")
}
