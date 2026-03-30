import { DietPreference } from "@prisma/client";
import { prisma } from "@/lib/db";
import { dietGenerateSchema } from "@/modules/diet/schema/diet.schema";

type Meal = { name: string; items: string[]; kcalEstimate: number };

function buildMeals(
  goal: string,
  preference: DietPreference,
): { title: string; summary: string; mealPlan: Meal[] } {
  const vegNote =
    preference === DietPreference.VEGAN
      ? "Plant proteins (lentils, tofu, tempeh) replace dairy and eggs."
      : preference === DietPreference.VEG
        ? "Paneer, Greek yogurt, legumes for protein diversity."
        : "Include lean meats or fish based on preference; adjust portions.";

  const base: Record<string, { title: string; summary: string; meals: Meal[] }> = {
    "weight-loss": {
      title: "High-satiety fat-loss plan (India-friendly)",
      summary: `Calorie-aware plan emphasizing protein, fiber, and consistent meal timing. ${vegNote}`,
      meals: [
        {
          name: "Breakfast",
          items: [
            "Oats or millets with milk or fortified soy",
            "1 fruit + handful nuts (portion-controlled)",
            "Black coffee or tea without sugar",
          ],
          kcalEstimate: 420,
        },
        {
          name: "Lunch",
          items: [
            "2 phulka or brown rice portion",
            "Dal + seasonal sabzi + salad",
            "Curd or plant yogurt (if vegan, unsweetened soy curd)",
          ],
          kcalEstimate: 520,
        },
        {
          name: "Snack",
          items: [
            "Sprouts chaat with lemon and chaat masala",
            "Or whey/plant protein shake if training",
          ],
          kcalEstimate: 220,
        },
        {
          name: "Dinner",
          items: [
            "Grilled paneer/tofu/chicken (portion by goal)",
            "Large veggie portion + 1 whole grain serving",
          ],
          kcalEstimate: 480,
        },
      ],
    },
    "muscle-gain": {
      title: "Muscle gain fueling (progressive surplus)",
      summary: `Protein-forward meals with structured carbs around training. ${vegNote}`,
      meals: [
        {
          name: "Breakfast",
          items: [
            "Eggs or paneer scramble / tofu scramble",
            "2–3 multigrain toasts or rice flakes with peanut butter",
          ],
          kcalEstimate: 620,
        },
        {
          name: "Lunch",
          items: [
            "Rice/chapati stack with chicken/soil or rajma",
            "Add ghee in moderation for density",
          ],
          kcalEstimate: 720,
        },
        {
          name: "Pre-workout",
          items: ["Banana + coffee", "Or small rice+pulses bowl"],
          kcalEstimate: 280,
        },
        {
          name: "Post-workout",
          items: [
            "Protein shake + fruit",
            "Optional: small potato/sweet potato for glycogen",
          ],
          kcalEstimate: 380,
        },
        {
          name: "Dinner",
          items: [
            "Large mixed protein bowl (dal + dairy/lean meat)",
            "Vegetables + grains to appetite",
          ],
          kcalEstimate: 700,
        },
      ],
    },
    maintenance: {
      title: "Maintenance plan (balanced, sustainable)",
      summary: `Stable energy intake with consistent protein. ${vegNote}`,
      meals: [
        {
          name: "Breakfast",
          items: ["Paratha moderation or idli/sambhar", "Protein side"],
          kcalEstimate: 480,
        },
        {
          name: "Lunch",
          items: ["Standard Indian thali—watch oil", "Salad first"],
          kcalEstimate: 600,
        },
        {
          name: "Dinner",
          items: ["Light grains + protein + vegetables"],
          kcalEstimate: 520,
        },
      ],
    },
    endurance: {
      title: "Endurance-focused fueling",
      summary: `Carbohydrate emphasis with hydration and electrolytes. ${vegNote}`,
      meals: [
        {
          name: "Breakfast",
          items: ["Oats/uppma with fruit", "Electrolyte drink if AM session"],
          kcalEstimate: 520,
        },
        {
          name: "Lunch",
          items: ["Rice or roti priority with moderate protein", "Low-fiber if pre-run"],
          kcalEstimate: 680,
        },
        {
          name: "Snack",
          items: ["Dates + salt", "Or isotonic beverage"],
          kcalEstimate: 200,
        },
        {
          name: "Dinner",
          items: ["Recovery bowl: carbs + protein + colorful veggies"],
          kcalEstimate: 640,
        },
      ],
    },
  };

  return {
    title: base[goal].title,
    summary: base[goal].summary,
    mealPlan: base[goal].meals,
  };
}

export const dietService = {
  async generateAndOptionalSave(raw: unknown, userId: string | null) {
    const parsed = dietGenerateSchema.safeParse(raw);
    if (!parsed.success) {
      throw new Error("Invalid diet request");
    }
    const { goal, preference } = parsed.data;
    const plan = buildMeals(goal, preference);
    const typeMap: Record<string, DietPreference> = {
      "weight-loss": preference,
      "muscle-gain": preference,
      maintenance: preference,
      endurance: preference,
    };
    const dietType = typeMap[goal] ?? preference;

    const saved = userId
      ? await prisma.dietPlan.create({
          data: {
            userId,
            type: dietType,
            title: plan.title,
            summary: plan.summary,
            mealPlan: plan.mealPlan,
          },
        })
      : null;

    return { plan, savedId: saved?.id ?? null };
  },
};
