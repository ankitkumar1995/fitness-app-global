import { planRepository } from "./repository";
import { PlanFormInput } from "./schema";

export class PlanService {
  async createPlan(gymId: string, data: PlanFormInput) {
    return planRepository.create({
      ...data,
      gymId,
    });
  }

  async updatePlan(id: string, gymId: string, data: Partial<PlanFormInput>) {
    return planRepository.update(id, gymId, data);
  }
}

export const planService = new PlanService();
