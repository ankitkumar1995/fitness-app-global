import { NextResponse } from "next";
import { auth } from "@/auth";
import { attendanceRepository } from "@/modules/attendance/repository";
import { z } from "zod";

const markAttendanceSchema = z.object({
  memberId: z.string().min(1, "Member ID is required"),
  note: z.string().optional(),
});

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

    const attendance = await attendanceRepository.findTodayByGymId(requestedGymId);
    return NextResponse.json(attendance);
  } catch (error) {
    console.error("[ATTENDANCE_GET]", error);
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
    const { memberId, note } = markAttendanceSchema.parse(json);

    const requestedGymId = json.gymId || gymId;
    if (!requestedGymId) {
       return new NextResponse("Bad Request", { status: 400 });
    }

    const record = await attendanceRepository.markAttendance(requestedGymId, memberId, note);
    return NextResponse.json(record);
  } catch (error: any) {
    console.error("[ATTENDANCE_POST]", error);
    if (error.name === "ZodError") {
      return NextResponse.json(error.errors, { status: 400 });
    }
    return new NextResponse("Internal Error", { status: 500 });
  }
}
