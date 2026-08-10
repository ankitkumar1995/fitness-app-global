import { NextResponse } from "next";
import { auth } from "@/auth";
import { memberRepository } from "@/modules/members/repository";
import { memberService } from "@/modules/members/service";
import { memberFormSchema } from "@/modules/members/schema";

export async function GET(request: Request) {
  try {
    const session = await auth();
    const gymId = session?.user?.gymId;

    if (!session || (!gymId && session.user.role !== "ADMIN")) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const query = searchParams.get("query") || undefined;
    
    // Fallback gymId from query for ADMIN
    const requestedGymId = searchParams.get("gymId") || gymId;
    if (!requestedGymId) {
       return new NextResponse("Bad Request: gymId required", { status: 400 });
    }

    const members = await memberRepository.findByGymId(requestedGymId, query);
    return NextResponse.json(members);
  } catch (error) {
    console.error("[MEMBERS_GET]", error);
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
    const body = memberFormSchema.parse(json);

    const requestedGymId = json.gymId || gymId;
    if (!requestedGymId) {
       return new NextResponse("Bad Request: gymId required", { status: 400 });
    }

    const member = await memberService.registerMember(requestedGymId, body);
    return NextResponse.json(member);
  } catch (error: any) {
    console.error("[MEMBERS_POST]", error);
    if (error.name === "ZodError") {
      return NextResponse.json(error.errors, { status: 400 });
    }
    return new NextResponse(error.message || "Internal Error", { status: 500 });
  }
}
