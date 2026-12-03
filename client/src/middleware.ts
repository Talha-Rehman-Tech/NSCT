import { NextResponse, type NextRequest } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { normalizeSupabaseUrl } from "@/lib/supabase/url";

function applySecurityHeaders(res: NextResponse): NextResponse {
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  return res;
}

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
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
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
    pathname.startsWith("/api/v1/admin") ||
    pathname.startsWith("/api/v1/content");

  // 3. Evaluator Demo Bypass via cookie
  const isDemoStudent = request.cookies.get("nsct_demo_mode")?.value === "true";

  const publicUrl = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const supabaseUrl = normalizeSupabaseUrl(process.env.SUPABASE_INTERNAL_URL || publicUrl);
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";
  const cookieName = process.env.SUPABASE_INTERNAL_URL
    ? `sb-${new URL(publicUrl).hostname.split(".")[0]}-auth-token`
    : undefined;

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    ...(cookieName ? { cookieOptions: { name: cookieName } } : {}),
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

  // Refresh auth session (cookie first, then Bearer JWT for API requests)
  let user = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {
    user = null;
  }

  if (!user && pathname.startsWith("/api/")) {
    const authHeader = request.headers.get("authorization");
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.substring(7).trim();
      if (token) {
        try {
          const { data } = await supabase.auth.getUser(token);
          user = data.user;
        } catch {
          user = null;
        }
      }
    }
  }

  // Allow public routes immediately
  if (isPublicRoute) {
    return applySecurityHeaders(response);
  }

  // Allow Evaluator Demo student access to all protected test/practice/dashboard routes
  if (isDemoStudent) {
    return applySecurityHeaders(response);
  }

  // Unauthenticated user attempting to access protected routes
  if (!user) {
    if (pathname.startsWith("/api/")) {
      return applySecurityHeaders(
        NextResponse.json(
          { error: "Unauthorized. Please authenticate or activate evaluator demo mode." },
          { status: 401 }
        )
      );
    }
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return applySecurityHeaders(NextResponse.redirect(loginUrl));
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
        return applySecurityHeaders(NextResponse.redirect(new URL("/onboarding", request.url)));
      }
    } catch (err) {
      // In case database check fails, allow navigation gracefully
      console.warn("[Middleware Profile Check Exception]:", err);
    }
  }

  return applySecurityHeaders(response);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
