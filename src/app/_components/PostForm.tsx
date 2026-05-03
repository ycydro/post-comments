"use server"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { createPost } from "../actions"

const PostForm = async () => {
  return (
    <form action={createPost} className="flex w-full flex-col gap-3">
      <Input name="title" placeholder="Enter title of your post..." />
      <Textarea name="content" placeholder="Enter content of your post..." />
      <Button type="submit">Post!</Button>
    </form>
  )
}

export default PostForm
