"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { gymRepository } from "@/modules/gym/repository/gym.repository";

export async function approveGymFormAction(formData: FormData) {
  const gymId = String(formData.get("gymId") ?? "");
  const session = await auth();
  if (session?.user?.role !== "ADMIN" || !gymId) {
    throw new Error("Forbidden");
  }
  await gymRepository.setApproved(gymId, true);
  revalidatePath("/admin");
  revalidatePath("/gyms");
}

export async function hideGymFormAction(formData: FormData) {
  const gymId = String(formData.get("gymId") ?? "");
  const session = await auth();
  if (session?.user?.role !== "ADMIN" || !gymId) {
    throw new Error("Forbidden");
  }
  await gymRepository.setApproved(gymId, false);
  revalidatePath("/admin");
  revalidatePath("/gyms");
}
