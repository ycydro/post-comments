import PostForm from "./_components/PostForm"
import PostsList from "./_components/PostsList"

export default function Page() {
  return (
    <div className="flex w-full max-w-150 flex-col gap-2 p-6">
      <PostForm />
      <PostsList />
    </div>
  )
}
