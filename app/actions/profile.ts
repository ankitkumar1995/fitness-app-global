"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { profileService } from "@/modules/users/service/profile.service";

export async function saveHealthProfile(
  _prev: { error?: string; ok?: boolean } | undefined,
  formData: FormData,
): Promise<{ error?: string; ok?: boolean }> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }
  const raw = {
    heightCm: formData.get("heightCm")
      ? Number(formData.get("heightCm"))
      : undefined,
    weightKg: formData.get("weightKg")
      ? Number(formData.get("weightKg"))
      : undefined,
    goals: (() => {
      const v = String(formData.get("goals") ?? "").trim();
      return v || undefined;
    })(),
    dietPreference: (() => {
      const v = String(formData.get("dietPreference") ?? "").trim();
      return v || undefined;
    })(),
    notes: (() => {
      const v = String(formData.get("notes") ?? "").trim();
      return v || undefined;
    })(),
  };
  try {
    await profileService.save(session.user.id, raw);
    revalidatePath("/dashboard");
    return { ok: true };
  } catch {
    return { error: "Could not save profile." };
  }
}
