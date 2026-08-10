import { NextResponse } from "next";
import { auth } from "@/auth";
import { classRepository } from "@/modules/classes/repository";
import { classService } from "@/modules/classes/service";
import { classFormSchema } from "@/modules/classes/schema";

export async function GET(request: Request) {
  try {
    const session = await auth();
    const gymId = session?.user?.gymId;

    if (!session || (!gymId && session.user.role !== "ADMIN" && session.user.role !== "GYM_OWNER")) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const requestedGymId = searchParams.get("gymId") || gymId;
    
    if (!requestedGymId) return new NextResponse("Bad Request", { status: 400 });

    const classes = await classRepository.findUpcomingByGymId(requestedGymId);
    return NextResponse.json(classes);
  } catch (error) {
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    const gymId = session?.user?.gymId;

    if (!session || (!gymId && session.user.role !== "ADMIN" && session.user.role !== "GYM_OWNER")) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const json = await request.json();
    const requestedGymId = json.gymId || gymId;
    if (!requestedGymId) return new NextResponse("Bad Request", { status: 400 });

    const body = classFormSchema.parse(json);
    const newClass = await classService.createClass(requestedGymId, body);
    
    return NextResponse.json(newClass);
  } catch (error: any) {
    if (error.name === "ZodError") return NextResponse.json(error.errors, { status: 400 });
    return new NextResponse("Internal Error", { status: 500 });
  }
}
