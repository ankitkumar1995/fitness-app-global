"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { auth } from "@/auth";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateAIBlogAction(topic: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
    You are an expert fitness blogger for FitSaaS India. 
    Write a high-quality, SEO-optimized blog post about: "${topic}".
    
    The post must be tailored for the Indian market (using Indian fitness context, diet, and gym culture).
    Format the output as a JSON object with the following structure:
    {
      "title": "A catchy, SEO-friendly title",
      "summary": "A 2-sentence meta summary",
      "content": "A detailed blog post in Markdown format (300-500 words) using H3 for subheadings.",
      "suggestedImagePrompt": "A descriptive prompt for Unsplash or AI image generator"
    }
    
    Ensure the content is professional, data-driven, and cites relevant 'Bharat-centric' fitness entities.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean JSON from potential markdown code blocks
    const cleanedText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw new Error("Failed to generate content. Please try again.");
  }
}

export async function saveBlogAction(data: {
  title: string;
  slug: string;
  content: string;
  image?: string;
}) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const blog = await prisma.blog.create({
    data: {
      title: data.title,
      slug: data.slug,
      content: data.content,
      image: data.image || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200",
      authorId: session.user.id,
    },
  });

  revalidatePath("/blog");
  return blog;
}

export async function deleteBlogAction(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  await prisma.blog.delete({
    where: { id },
  });

  revalidatePath("/blog");
}
