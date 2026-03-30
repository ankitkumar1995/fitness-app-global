"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";

const reviewSchema = z.object({
  gymId: z.string().optional(),
  programId: z.string().optional(),
  rating: z.string().min(1, "Please select a rating"),
  comment: z.string().min(10, "Comment must be at least 10 characters"),
}).refine(data => data.gymId || data.programId, {
  message: "Please select either a gym or a program to review",
  path: ["gymId"],
});

type ReviewFormValues = z.infer<typeof reviewSchema>;

interface ReviewFormProps {
  gyms: { id: string, name: string }[];
  programs: { id: string, title: string }[];
}

export function ReviewForm({ gyms, programs }: ReviewFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: "5",
    }
  });

  const onSubmit = async (data: ReviewFormValues) => {
    setLoading(true);
    // Simulation of API call
    console.log("Submitting review:", data);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    router.push("/reviews");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Select Gym</label>
          <select 
            {...register("gymId")}
            className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all dark:border-zinc-800"
          >
            <option value="">No Gym</option>
            {gyms.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Select Program</label>
          <select 
            {...register("programId")}
            className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all dark:border-zinc-800"
          >
            <option value="">No Program</option>
            {programs.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
          </select>
        </div>
      </div>
      {errors.gymId && <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">{errors.gymId.message}</p>}

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Rating (1-5)</label>
        <select 
          {...register("rating")}
          className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all dark:border-zinc-800"
        >
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Very Good</option>
          <option value="3">3 - Good</option>
          <option value="2">2 - Fair</option>
          <option value="1">1 - Poor</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Comment</label>
        <textarea 
          {...register("comment")} 
          rows={5}
          className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all dark:border-zinc-800"
          placeholder="What was your experience like? Mention equipment, coaching, or results..."
        />
        {errors.comment && <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">{errors.comment.message}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="group relative w-full overflow-hidden rounded-2xl bg-black px-8 py-4 text-sm font-black uppercase tracking-tighter text-white shadow-2xl transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
      >
        <span className="relative z-10">{loading ? "Submitting..." : "Submit Review"}</span>
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </button>
    </form>
  );
}
