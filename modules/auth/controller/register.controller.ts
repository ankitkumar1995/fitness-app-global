import { NextResponse } from "next/server";
import { AuthServiceError, authService } from "@/modules/auth/service/auth.service";

export async function handleRegister(request: Request) {
  try {
    const body: unknown = await request.json();
    const user = await authService.register(body);
    return NextResponse.json({ ok: true, user }, { status: 201 });
  } catch (e) {
    if (e instanceof AuthServiceError) {
      if (e.code === "EMAIL_EXISTS") {
        return NextResponse.json({ error: e.message }, { status: 409 });
      }
      return NextResponse.json({ error: e.message }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
