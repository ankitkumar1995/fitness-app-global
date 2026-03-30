import type { Role } from "@prisma/client";
import { prisma } from "@/lib/db";

export const userAuthRepository = {
  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  create(input: {
    email: string;
    passwordHash: string;
    name?: string | null;
    role: Role;
  }) {
    return prisma.user.create({
      data: {
        email: input.email,
        passwordHash: input.passwordHash,
        name: input.name,
        role: input.role,
      },
    });
  },
};
