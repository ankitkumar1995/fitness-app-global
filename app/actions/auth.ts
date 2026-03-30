"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";

export async function signInCredentials(
  _prevState: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  try {
    await signIn("credentials", {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      redirectTo: String(formData.get("callbackUrl") ?? "") || "/dashboard",
    });
  } catch (e) {
    if (e instanceof AuthError) {
      return { error: "Invalid email or password." };
    }
    throw e;
  }
  return {};
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
