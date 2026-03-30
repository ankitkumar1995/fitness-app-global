import { handleRegister } from "@/modules/auth/controller/register.controller";

export async function POST(request: Request) {
  return handleRegister(request);
}
