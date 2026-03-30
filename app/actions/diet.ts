"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { DietPreference } from "@prisma/client";

export async function saveDietPlan(userId: string, plan: { title: string; summary: string; mealPlan: any }, preference: DietPreference) {
  if (!userId) throw new Error("Unauthorized");

  const savedPlan = await prisma.dietPlan.create({
    data: {
      userId,
      title: plan.title,
      summary: plan.summary,
      mealPlan: plan.mealPlan as any,
      type: preference,
    },
  });

  revalidatePath("/dashboard");
  return savedPlan;
}

export async function deleteDietPlan(planId: string, userId: string) {
  if (!userId) throw new Error("Unauthorized");

  await prisma.dietPlan.delete({
    where: {
      id: planId,
      userId,
    },
  });

  revalidatePath("/dashboard");
}
