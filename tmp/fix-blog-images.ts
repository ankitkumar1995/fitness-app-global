import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const updates = [
    {
      slug: "best-vegetarian-diet-plan-muscle-gain-india",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200"
    },
    {
      slug: "how-to-open-gym-mumbai-cost-license-tech",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200"
    },
    {
      slug: "fitsaas-india-vs-gyms24-vs-akton-comparison",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200"
    }
  ];

  for (const update of updates) {
    await prisma.blog.update({
      where: { slug: update.slug },
      data: { image: update.image }
    });
    console.log(`Updated image for: ${update.slug}`);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
