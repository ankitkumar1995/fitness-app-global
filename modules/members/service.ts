import { memberRepository } from "./repository";
import { planRepository } from "../plans/repository";
import { MemberFormInput } from "./schema";

export class MemberService {
  async registerMember(gymId: string, data: MemberFormInput) {
    // 1. Fetch Plan to know duration
    const plan = await planRepository.findById(data.membershipPlanId);
    if (!plan) throw new Error("Invalid plan selected");

    // 2. Calculate Expiry
    const joinDate = data.joinDate || new Date();
    const expiryDate = new Date(joinDate);
    expiryDate.setDate(expiryDate.getDate() + plan.durationDays);

    // 3. Save
    return memberRepository.create({
      ...data,
      gymId,
      joinDate,
      expiryDate,
      status: "ACTIVE",
    });
  }

  async extendMembership(memberId: string, planId: string, gymId: string) {
    const member = await memberRepository.findById(memberId, gymId);
    if (!member) throw new Error("Member not found");

    const plan = await planRepository.findById(planId);
    if (!plan) throw new Error("Invalid plan selected");

    let newExpiryDate = new Date(member.expiryDate);
    
    // If already expired, start from today
    if (newExpiryDate < new Date()) {
      newExpiryDate = new Date();
    }
    
    newExpiryDate.setDate(newExpiryDate.getDate() + plan.durationDays);

    return memberRepository.update(memberId, {
      membershipPlanId: planId,
      expiryDate: newExpiryDate,
      status: "ACTIVE",
    });
  }
}

export const memberService = new MemberService();
