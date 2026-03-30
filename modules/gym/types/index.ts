import type { Gym, GymSubscription } from "@prisma/client";

export type GymWithSubscription = Gym & {
  subscription: GymSubscription | null;
};
