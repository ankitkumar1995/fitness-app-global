import { auth } from "@/auth";
import { NextResponse } from "next/server";
import {
  hasMinimumRole,
  pathRequiresRole,
  routeMatchers,
} from "@/middleware/rbac";

const locales = ["en", "hi", "hin"] as const;
const defaultLocale = "en";

/**
 * Next.js 16+: `middleware.ts` was renamed to `proxy.ts` (same role: run before routes).
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/proxy
 */
export default auth((req) => {
  const { nextUrl } = req;
  const pathname = nextUrl.pathname;
  const session = req.auth;
  const locale = locales.find(
    (supportedLocale) =>
      pathname === `/${supportedLocale}` ||
      pathname.startsWith(`/${supportedLocale}/`),
  );

  if (!locale) {
    const cookieLocale = req.cookies.get("NEXT_LOCALE")?.value;
    const redirectLocale = locales.includes(
      cookieLocale as (typeof locales)[number],
    )
      ? cookieLocale
      : defaultLocale;

    nextUrl.pathname = `/${redirectLocale}${pathname}`;
    const response = NextResponse.redirect(nextUrl);
    response.cookies.set("NEXT_LOCALE", redirectLocale);
    return response;
  }

  const localizedPathname = pathname.slice(locale.length + 1) || "/";

  const isAuthPage = routeMatchers.authRoutes.some(
    (r) => localizedPathname === r || localizedPathname.startsWith(`${r}/`),
  );

  if (session?.user && isAuthPage) {
    return NextResponse.redirect(new URL(`/${locale}/dashboard`, nextUrl));
  }

  const required = pathRequiresRole(localizedPathname);
  if (required) {
    if (!session?.user) {
      const login = new URL(`/${locale}/login`, nextUrl);
      login.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(login);
    }
    if (!hasMinimumRole(session.user.role, required)) {
      return NextResponse.redirect(new URL(`/${locale}/unauthorized`, nextUrl));
    }
  }

  if (
    localizedPathname.startsWith(routeMatchers.userDashboard) &&
    !session?.user
  ) {
    const login = new URL(`/${locale}/login`, nextUrl);
    login.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon.png|sitemap.xml|robots.txt).*)",
  ],
};
