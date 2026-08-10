import { NextResponse } from "next";
import { auth } from "@/auth";
import { planRepository } from "@/modules/plans/repository";
import { planService } from "@/modules/plans/service";
import { planFormSchema } from "@/modules/plans/schema";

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

    const plans = await planRepository.findByGymId(requestedGymId);
    return NextResponse.json(plans);
  } catch (error) {
    console.error("[PLANS_GET]", error);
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
    const body = planFormSchema.parse(json);

    const requestedGymId = json.gymId || gymId;
    if (!requestedGymId) {
       return new NextResponse("Bad Request", { status: 400 });
    }

    const plan = await planService.createPlan(requestedGymId, body);
    return NextResponse.json(plan);
  } catch (error: any) {
    console.error("[PLANS_POST]", error);
    if (error.name === "ZodError") {
      return NextResponse.json(error.errors, { status: 400 });
    }
    return new NextResponse("Internal Error", { status: 500 });
  }
}
