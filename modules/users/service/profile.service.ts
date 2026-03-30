import { healthProfileSchema } from "@/modules/users/schema/profile.schema";
import { profileRepository } from "@/modules/users/repository/profile.repository";

export const profileService = {
  async save(userId: string, raw: unknown) {
    const parsed = healthProfileSchema.safeParse(raw);
    if (!parsed.success) {
      throw new Error("Invalid profile");
    }
    const d = parsed.data;
    return profileRepository.upsertForUser(userId, {
      heightCm: d.heightCm,
      weightKg: d.weightKg,
      goals: d.goals,
      dietPreference: d.dietPreference,
      notes: d.notes,
    });
  },
};
