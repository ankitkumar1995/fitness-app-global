import { Role } from "@prisma/client";
import { hashPassword } from "@/lib/password";
import { registerSchema } from "@/modules/auth/schema/auth.schema";
import { userAuthRepository } from "@/modules/auth/repository/user-auth.repository";

export class AuthServiceError extends Error {
  constructor(
    message: string,
    readonly code: "EMAIL_EXISTS" | "VALIDATION",
  ) {
    super(message);
    this.name = "AuthServiceError";
  }
}

export const authService = {
  async register(raw: unknown) {
    const parsed = registerSchema.safeParse(raw);
    if (!parsed.success) {
      throw new AuthServiceError("Invalid registration payload", "VALIDATION");
    }
    const { email, password, name, role } = parsed.data;
    const existing = await userAuthRepository.findByEmail(email);
    if (existing) {
      throw new AuthServiceError("Email already registered", "EMAIL_EXISTS");
    }
    const passwordHash = await hashPassword(password);
    const user = await userAuthRepository.create({
      email,
      passwordHash,
      name,
      role: role ?? Role.USER,
    });
    return { id: user.id, email: user.email, role: user.role };
  },
};
