import { auth } from "@/auth";
import { NextResponse } from "next/server";
import {
  hasMinimumRole,
  pathRequiresRole,
  routeMatchers,
} from "@/middleware/rbac";

/**
 * Next.js 16+: `middleware.ts` was renamed to `proxy.ts` (same role: run before routes).
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/proxy
 */
export default auth((req) => {
  const { nextUrl } = req;
  const pathname = nextUrl.pathname;
  const session = req.auth;

  const isAuthPage = routeMatchers.authRoutes.some(
    (r) => pathname === r || pathname.startsWith(`${r}/`),
  );

  if (session?.user && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl));
  }

  const required = pathRequiresRole(pathname);
  if (required) {
    if (!session?.user) {
      const login = new URL("/login", nextUrl);
      login.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(login);
    }
    if (!hasMinimumRole(session.user.role, required)) {
      return NextResponse.redirect(new URL("/unauthorized", nextUrl));
    }
  }

  if (pathname.startsWith(routeMatchers.userDashboard) && !session?.user) {
    const login = new URL("/login", nextUrl);
    login.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/gym-dashboard/:path*",
    "/login",
    "/register",
  ],
};
