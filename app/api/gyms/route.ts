import { handleCreateGym, handleListGyms } from "@/modules/gym/controller/gym.controller";

export async function GET(request: Request) {
  return handleListGyms(request);
}

export async function POST(request: Request) {
  return handleCreateGym(request);
}
