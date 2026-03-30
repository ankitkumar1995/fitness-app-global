import type { Role } from "@prisma/client";

export const routeMatchers = {
  adminPrefix: "/admin",
  gymOwnerPrefix: "/gym-dashboard",
  userDashboard: "/dashboard",
  authRoutes: ["/login", "/register"] as const,
};

export function pathRequiresRole(pathname: string): Role | null {
  if (pathname.startsWith(routeMatchers.adminPrefix)) return "ADMIN";
  if (pathname.startsWith(routeMatchers.gymOwnerPrefix)) return "GYM_OWNER";
  return null;
}

/** Minimal role hierarchy: ADMIN > GYM_OWNER > USER */
const rank: Record<Role, number> = {
  ADMIN: 3,
  GYM_OWNER: 2,
  USER: 1,
};

export function hasMinimumRole(userRole: Role, required: Role): boolean {
  return rank[userRole] >= rank[required];
}
