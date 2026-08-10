import { classRepository } from "./repository";
import { ClassFormInput } from "./schema";

export class ClassService {
  async createClass(gymId: string, data: ClassFormInput) {
    return classRepository.create({
      ...data,
      gymId,
    });
  }

  async bookSlot(classId: string, memberId: string) {
    const gymClass = await classRepository.findById(classId);
    if (!gymClass) throw new Error("Class not found");

    const currentBookings = await classRepository.countBookings(classId);
    if (currentBookings >= gymClass.capacity) {
      throw new Error("Class is fully booked");
    }

    // Check if already booked
    const existing = gymClass.bookings.find(b => b.memberId === memberId && b.status === "CONFIRMED");
    if (existing) {
       throw new Error("Member already booked for this class");
    }

    return classRepository.bookClass(classId, memberId);
  }
}

export const classService = new ClassService();
