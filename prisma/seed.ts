import {
  Difficulty,
  PrismaClient,
  Role,
  DietPreference,
} from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@fitsaas.local";
  const ownerEmail = "owner@fitsaas.local";
  const userEmail = "member@fitsaas.local";

  const passwordHash = await bcrypt.hash("Password123!", 12);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "Platform Admin",
      passwordHash,
      role: Role.ADMIN,
    },
  });

  const owner = await prisma.user.upsert({
    where: { email: ownerEmail },
    update: {},
    create: {
      email: ownerEmail,
      name: "Gym Owner",
      passwordHash,
      role: Role.GYM_OWNER,
    },
  });

  await prisma.user.upsert({
    where: { email: userEmail },
    update: {},
    create: {
      email: userEmail,
      name: "Member",
      passwordHash,
      role: Role.USER,
    },
  });

  const gym = await prisma.gym.upsert({
    where: { slug: "iron-core-ahmedabad" },
    update: {},
    create: {
      name: "Iron Core Fitness",
      slug: "iron-core-ahmedabad",
      description:
        "Premium strength and conditioning floor serving Ahmedabad with certified coaches and nutrition desk support.",
      city: "Ahmedabad",
      state: "Gujarat",
      franchiseTag: "Iron Core Network",
      isApproved: true,
      ownerId: owner.id,
      metaTitle: "Iron Core Fitness | Best gym in Ahmedabad",
      metaDescription:
        "Strength floor, nutrition guidance, and structured programming for busy professionals in Ahmedabad.",
    },
  });

  await prisma.gymSubscription.upsert({
    where: { gymId: gym.id },
    update: { status: "ACTIVE" },
    create: {
      gymId: gym.id,
      plan: "PRO",
      status: "ACTIVE",
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  await prisma.exercise.upsert({
    where: { slug: "goblet-squat-foundation" },
    update: {},
    create: {
      name: "Goblet Squat (Foundation Pattern)",
      slug: "goblet-squat-foundation",
      difficulty: Difficulty.BEGINNER,
      category: "Lower body",
      warmup: false,
      instructions:
        "Hold a single dumbbell or kettlebell at chest height. Sit hips back and down, keeping ribs stacked over pelvis. Drive evenly through mid-foot and stand tall. Great for learning squat mechanics with upright torso.",
      metaTitle: "Goblet squat tutorial for beginners",
      metaDescription:
        "Step-by-step goblet squat cues for Indian gym beginners focused on safe depth and posture.",
    },
  });

  await prisma.exercise.upsert({
    where: { slug: "dynamic-hip-mobility-warmup" },
    update: {},
    create: {
      name: "Dynamic Hip Mobility Circuit",
      slug: "dynamic-hip-mobility-warmup",
      difficulty: Difficulty.BEGINNER,
      category: "Warmup",
      warmup: true,
      instructions:
        "90/90 hip switches, bodyweight lateral lunges, and hip circles for two rounds of 30–45 seconds each. Keeps synovial fluid moving before heavy squats or running.",
      metaTitle: "Daily hip warmup routine before leg day",
      metaDescription:
        "Short mobility circuit for gym-goers who sit long hours and need safer hip ranges before training.",
    },
  });

  await prisma.supplementArticle.upsert({
    where: { slug: "protein-india-practical-guide" },
    update: {},
    create: {
      slug: "protein-india-practical-guide",
      title: "Protein supplementation for Indian diets: practical guardrails",
      summary:
        "How to pair dairy, pulses, and powders without overspending or GI issues.",
      body: `Entity primer:
- Whey: fast digesting; useful post-training for many (not mandatory for everyone).
- Casein: slower; sometimes helpful before long fasting windows.
- Plant blends: choose diversified sources (pea + rice) for amino completeness.

Checklist:
- Aim for baseline protein from whole foods first.
- Third-party tested products matter when budget allows.
- Hydrate; spread intake across meals for satiety.

This is educational content—not medical advice. Consult a clinician for renal or metabolic conditions.`,
      published: true,
      metaTitle: "Protein supplements India — practical guide",
      metaDescription:
        "Balanced, non-hype guidance on protein powders within typical Indian eating patterns.",
    },
  });

  await prisma.healthProfile.upsert({
    where: { userId: admin.id },
    update: {},
    create: {
      userId: admin.id,
      heightCm: 175,
      weightKg: 72,
      goals: "Maintain strength while managing a founder schedule.",
      dietPreference: DietPreference.CUSTOM,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
