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
