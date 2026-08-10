import { NextResponse } from "next";
import { auth } from "@/auth";
import { staffRepository } from "@/modules/staff/repository";
import { staffService } from "@/modules/staff/service";
import { staffFormSchema } from "@/modules/staff/schema";

export async function GET(request: Request) {
  try {
    const session = await auth();
    const gymId = session?.user?.gymId;

    if (!session || (!gymId && session.user.role !== "ADMIN")) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const requestedGymId = searchParams.get("gymId") || gymId;
    if (!requestedGymId) {
       return new NextResponse("Bad Request", { status: 400 });
    }

    const staff = await staffRepository.findByGymId(requestedGymId);
    return NextResponse.json(staff);
  } catch (error) {
    console.error("[STAFF_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    const gymId = session?.user?.gymId;

    if (!session || (!gymId && session.user.role !== "ADMIN")) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const json = await request.json();
    const body = staffFormSchema.parse(json);

    const requestedGymId = json.gymId || gymId;
    if (!requestedGymId) {
       return new NextResponse("Bad Request", { status: 400 });
    }

    const staff = await staffService.addStaff(requestedGymId, body);
    return NextResponse.json(staff);
  } catch (error: any) {
    console.error("[STAFF_POST]", error);
    if (error.name === "ZodError") {
      return NextResponse.json(error.errors, { status: 400 });
    }
    return new NextResponse("Internal Error", { status: 500 });
  }
}
