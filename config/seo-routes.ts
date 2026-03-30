/** Cities used for SSG + sitemap (expand over time). */
export const SEO_CITIES = [
  { slug: "mumbai", name: "Mumbai", localities: ["Andheri", "Bandra", "Juhu", "Worli", "Powai"] },
  { slug: "delhi", name: "Delhi", localities: ["Dwarka", "Rohini", "Saket", "Hauz Khas", "Connaught Place"] },
  { slug: "bangalore", name: "Bangalore", localities: ["Koramangala", "Indiranagar", "HSR Layout", "Whitefield", "Jayanagar"] },
  { slug: "ahmedabad", name: "Ahmedabad", localities: ["Prahladnagar", "Satellite", "Vastrapur", "Bopal", "Gota"] },
  { slug: "pune", name: "Pune", localities: ["Baner", "Hinjewadi", "Kothrud", "Viman Nagar", "Kalyani Nagar"] },
  { slug: "hyderabad", name: "Hyderabad", localities: ["Gachibowli", "Hitech City", "Jubilee Hills", "Banjara Hills", "Kukatpally"] },
  { slug: "chennai", name: "Chennai", localities: ["Adyar", "Anna Nagar", "T-Nagar", "Velachery", "Mylapore"] },
  { slug: "kolkata", name: "Kolkata", localities: ["Salt Lake", "New Town", "Park Street", "Ballygunge", "Dum Dum"] },
] as const;

export type SeoCitySlug = (typeof SEO_CITIES)[number]["slug"];

/** Diet goal slugs for programmatic SEO pages. */
export const SEO_DIET_GOALS = [
  {
    slug: "weight-loss",
    title: "Weight Loss",
    keywords: ["calorie deficit", "high protein", "fiber", "India diet plan"],
  },
  {
    slug: "muscle-gain",
    title: "Muscle Gain",
    keywords: ["protein surplus", "strength training nutrition", "lean bulk"],
  },
  {
    slug: "maintenance",
    title: "Maintenance",
    keywords: ["balanced macros", "sustainable eating", "active lifestyle"],
  },
  {
    slug: "endurance",
    title: "Endurance",
    keywords: ["carb timing", "hydration", "steady-state cardio fueling"],
  },
] as const;

export type SeoDietGoalSlug = (typeof SEO_DIET_GOALS)[number]["slug"];

export function isSeoCitySlug(s: string): s is SeoCitySlug {
  return SEO_CITIES.some((c) => c.slug === s);
}

export function isSeoDietGoalSlug(s: string): s is SeoDietGoalSlug {
  return SEO_DIET_GOALS.some((g) => g.slug === s);
}
