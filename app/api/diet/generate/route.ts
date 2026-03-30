import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { dietService } from "@/modules/diet/service/diet.service";

export async function POST(request: Request) {
  const session = await auth();
  const body: unknown = await request.json();
  try {
    const result = await dietService.generateAndOptionalSave(
      body,
      session?.user?.id ?? null,
    );
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
