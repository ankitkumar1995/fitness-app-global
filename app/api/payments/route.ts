import { NextResponse } from "next";
import { auth } from "@/auth";
import { paymentRepository } from "@/modules/payments/repository";
import { paymentService } from "@/modules/payments/service";
import { paymentFormSchema } from "@/modules/payments/schema";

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

    const payments = await paymentRepository.findByGymId(requestedGymId);
    return NextResponse.json(payments);
  } catch (error) {
    console.error("[PAYMENTS_GET]", error);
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
    const body = paymentFormSchema.parse(json);

    const requestedGymId = json.gymId || gymId;
    if (!requestedGymId) {
       return new NextResponse("Bad Request", { status: 400 });
    }

    const payment = await paymentService.recordPayment(requestedGymId, body);
    return NextResponse.json(payment);
  } catch (error: any) {
    console.error("[PAYMENTS_POST]", error);
    if (error.name === "ZodError") {
      return NextResponse.json(error.errors, { status: 400 });
    }
    return new NextResponse("Internal Error", { status: 500 });
  }
}
