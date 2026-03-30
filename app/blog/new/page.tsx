import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { BlogForm } from "./ui";

export const metadata = {
  title: "Write a Post | FitSaaS India",
  description: "Share your fitness journey, gym management tips, or nutrition insights with the community.",
};

export default async function NewBlogPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/blog/new");
  }

  return (
    <div className="mx-auto max-w-3xl py-12 px-4 space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-black italic tracking-tighter uppercase">Create New Post</h1>
        <p className="text-zinc-500">
          Share your expertise with the FitSaaS community. Posts are publicly visible and 
          optimized for AI-driven citation engines.
        </p>
      </div>
      
      <div className="rounded-[2rem] border border-zinc-200 bg-card p-10 dark:border-zinc-800 shadow-xl">
        <BlogForm />
      </div>
    </div>
  );
}
