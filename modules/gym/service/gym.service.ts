import {
  SubscriptionPlan,
  SubscriptionStatus,
} from "@prisma/client";
import { prisma } from "@/lib/db";
import { slugify } from "@/lib/slug";
import {
  createGymSchema,
  updateGymSchema,
} from "@/modules/gym/schema/gym.schema";
import { gymRepository } from "@/modules/gym/repository/gym.repository";

export class GymServiceError extends Error {
  constructor(
    message: string,
    readonly code: "VALIDATION" | "FORBIDDEN" | "NOT_FOUND",
  ) {
    super(message);
    this.name = "GymServiceError";
  }
}

async function ensureUniqueSlug(base: string) {
  let slug = slugify(base);
  let suffix = 0;
  for (;;) {
    const candidate = suffix === 0 ? slug : `${slug}-${suffix}`;
    const existing = await gymRepository.findBySlug(candidate);
    if (!existing) return candidate;
    suffix += 1;
  }
}

export const gymService = {
  async createForOwner(ownerId: string, raw: unknown) {
    const parsed = createGymSchema.safeParse(raw);
    if (!parsed.success) {
      throw new GymServiceError("Invalid gym payload", "VALIDATION");
    }
    const body = parsed.data;
    const slug = await ensureUniqueSlug(body.name);
    const gym = await gymRepository.create({
      name: body.name,
      slug,
      description: body.description,
      city: body.city,
      state: body.state,
      address: body.address,
      franchiseTag: body.franchiseTag,
      ownerId,
      metaTitle: `${body.name} | ${body.city}`,
      metaDescription: body.description.slice(0, 155),
    });
    await prisma.gymSubscription.create({
      data: {
        gymId: gym.id,
        plan: SubscriptionPlan.BASIC,
        status: SubscriptionStatus.TRIALING,
        currentPeriodEnd: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      },
    });
    return gym;
  },

  async updateOwned(ownerId: string, raw: unknown) {
    const parsed = updateGymSchema.safeParse(raw);
    if (!parsed.success) {
      throw new GymServiceError("Invalid gym update", "VALIDATION");
    }
    const { id, ...rest } = parsed.data;
    try {
      return await gymRepository.update(id, ownerId, {
        ...rest,
        metaTitle:
          rest.name && rest.city
            ? `${rest.name} | ${rest.city}`
            : undefined,
        metaDescription: rest.description?.slice(0, 155),
      });
    } catch {
      throw new GymServiceError("Gym not found or access denied", "NOT_FOUND");
    }
  },
};
