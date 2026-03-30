"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { generateAIBlogAction, saveBlogAction } from "@/app/actions";

const blogSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  summary: z.string().min(20, "Summary must be at least 20 characters"),
  content: z.string().min(50, "Content must be at least 50 characters"),
  image: z.string().url("Please enter a valid image URL").optional().or(z.literal("")),
});

type BlogFormValues = z.infer<typeof blogSchema>;

export function BlogForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<BlogFormValues>({
    resolver: zodResolver(blogSchema),
  });

  const currentTitle = watch("title");

  const onGenerateAI = async () => {
    if (!currentTitle || currentTitle.length < 5) {
      alert("Please enter a basic title/topic first so AI knows what to write about.");
      return;
    }

    setAiGenerating(true);
    try {
      const data = await generateAIBlogAction(currentTitle);
      setValue("title", data.title);
      setValue("summary", data.summary);
      setValue("content", data.content);
      // Optional: You could also use data.suggestedImagePrompt to fetch an image
    } catch (error) {
      console.error(error);
      alert("AI Generation failed. Check your API key or network.");
    } finally {
      setAiGenerating(false);
    }
  };

  const onSubmit = async (data: BlogFormValues) => {
    setLoading(true);
    try {
      const slug = data.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      
      await saveBlogAction({
        ...data,
        slug,
      });
      router.push("/blog");
    } catch (error) {
      console.error(error);
      alert("Failed to save post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex-1 space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Post Title / Topic</label>
            <input 
              {...register("title")} 
              className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all dark:border-zinc-800"
              placeholder="e.g., The Future of Fitness in Mumbai"
            />
          </div>
          <button
            type="button"
            onClick={onGenerateAI}
            disabled={aiGenerating}
            className="h-[52px] rounded-2xl border border-primary/30 bg-primary/5 px-6 text-xs font-black uppercase tracking-tighter text-primary transition-all hover:bg-primary hover:text-white disabled:opacity-50"
          >
            {aiGenerating ? "✨ Generating..." : "✨ AI Generate"}
          </button>
        </div>
        {errors.title && <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">{errors.title.message}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Summary (SEO Meta)</label>
        <textarea 
          {...register("summary")} 
          rows={2}
          className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all dark:border-zinc-800 resize-none"
          placeholder="A brief overview for the blog listing..."
        />
        {errors.summary && <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">{errors.summary.message}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Main Content (Markdown)</label>
        <textarea 
          {...register("content")} 
          rows={12}
          className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all dark:border-zinc-800"
          placeholder="Your deep-dive article goes here..."
        />
        {errors.content && <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">{errors.content.message}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Cover Image URL (Unsplash recommended)</label>
        <input 
          {...register("image")} 
          className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all dark:border-zinc-800"
          placeholder="https://images.unsplash.com/..."
        />
      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={loading || aiGenerating}
          className="group relative w-full overflow-hidden rounded-2xl bg-primary px-8 py-5 text-sm font-black uppercase tracking-tighter text-primary-foreground shadow-[0_20px_40px_rgba(255,255,255,0.05)] transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
        >
          <span className="relative z-10">{loading ? "Publishing..." : "Publish to Bharat Ecosystem"}</span>
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </button>
      </div>
    </form>
  );
}
