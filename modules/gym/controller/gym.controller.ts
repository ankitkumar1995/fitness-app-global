import { NextResponse } from "next/server";
import { Role } from "@prisma/client";
import { auth } from "@/auth";
import {
  GymServiceError,
  gymService,
} from "@/modules/gym/service/gym.service";
import { gymRepository } from "@/modules/gym/repository/gym.repository";

export async function handleListGyms(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city");
  const gyms = city
    ? await gymRepository.listPublicByCity(city)
    : await gymRepository.listApproved();
  return NextResponse.json({ gyms });
}

export async function handleCreateGym(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== Role.GYM_OWNER && session.user.role !== Role.ADMIN) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  try {
    const body: unknown = await request.json();
    const gym = await gymService.createForOwner(session.user.id, body);
    return NextResponse.json({ gym }, { status: 201 });
  } catch (e) {
    if (e instanceof GymServiceError) {
      return NextResponse.json({ error: e.message }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
