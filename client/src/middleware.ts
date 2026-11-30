import { NextResponse, type NextRequest } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const pathname = request.nextUrl.pathname;

  // 1. Static and internal Next.js assets are excluded
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.match(/\.(png|jpg|jpeg|gif|webp|svg|css|js|ico)$/)
  ) {
    return response;
  }

  // 2. Public route whitelist (Landing, Syllabus, Practice view, and Auth are public; Dashboard & Arena require auth)
  const isPublicRoute =
    pathname === "/" ||
    pathname === "/syllabus" ||
    pathname === "/practice" ||
    pathname === "/quiz" ||
    pathname === "/review" ||
    pathname.startsWith("/review/") ||
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname === "/onboarding" ||
    pathname === "/auth/callback" ||
    pathname.startsWith("/api/v1/health") ||
    pathname.startsWith("/api/v1/auth") ||
    pathname.startsWith("/api/v1/content");

  // 3. Evaluator Demo Bypass via cookie
  const isDemoStudent = request.cookies.get("nsct_demo_mode")?.value === "true";

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "http://localhost:54321";
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return request.cookies.get(name)?.value;
      },
      set(name: string, value: string, options: CookieOptions) {
        request.cookies.set({ name, value, ...options });
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        response.cookies.set({ name, value, ...options });
      },
      remove(name: string, options: CookieOptions) {
        request.cookies.set({ name, value: "", ...options });
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        response.cookies.set({ name, value: "", ...options });
      },
    },
  });

  // Refresh auth session
  let user = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {
    user = null;
  }

  // Allow public routes immediately
  if (isPublicRoute) {
    return response;
  }

  // Allow Evaluator Demo student access to all protected test/practice/dashboard routes
  if (isDemoStudent) {
    return response;
  }

  // Unauthenticated user attempting to access protected routes
  if (!user) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: "Unauthorized. Please authenticate or activate evaluator demo mode." },
        { status: 401 }
      );
    }
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Authenticated user guard: when visiting /dashboard or /arena, ensure profile exists
  if (pathname === "/dashboard" || pathname === "/arena") {
    try {
      const { data: profile } = await supabase
        .from("profiles")
        .select("id")
        .eq("auth_user_id", user.id)
        .maybeSingle();

      if (!profile) {
        return NextResponse.redirect(new URL("/onboarding", request.url));
      }
    } catch (err) {
      // In case database check fails, allow navigation gracefully
      console.warn("[Middleware Profile Check Exception]:", err);
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
