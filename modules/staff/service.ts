import { staffRepository } from "./repository";
import { StaffFormInput } from "./schema";

export class StaffService {
  async addStaff(gymId: string, data: StaffFormInput) {
    return staffRepository.create({
      ...data,
      gymId,
      joinDate: data.joinDate || new Date(),
    });
  }
}

export const staffService = new StaffService();
