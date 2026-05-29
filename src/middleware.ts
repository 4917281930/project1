import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const locales = ["vi", "en"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    return NextResponse.redirect(new URL("/vi", request.url));
  }

  const firstSegment = pathname.split("/")[1];
  if (!pathname.startsWith("/studio") && !locales.includes(firstSegment) && !pathname.startsWith("/api")) {
    return NextResponse.redirect(new URL(`/vi${pathname}`, request.url));
  }

  return updateSession(request);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"]
};
