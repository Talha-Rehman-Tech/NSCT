import { supabase } from "@/lib/supabase";

const rawServerUrl =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "";

const cleanServerUrl = rawServerUrl.replace(/\/+$/, "");

const SERVER_URL = cleanServerUrl
  ? cleanServerUrl
  : (typeof window !== "undefined" && !window.location.hostname.includes("localhost")
    ? ""
    : "http://localhost:5000");

export async function apiFetch<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = `${SERVER_URL}${path}`;

  let token: string | null = null;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    token = session?.access_token || null;
  } catch { }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  if (typeof document !== "undefined" && document.cookie.includes("nsct_demo_mode=true")) {
    headers["x-demo-bypass"] = "true";
  }

  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      headers,
      credentials: "include",
    });
  } catch (netErr) {
    // If external Express backend (e.g. port 5000) is unreachable, fallback to internal Next.js App Router route
    if (typeof window !== "undefined" && url.startsWith("http://localhost:5000")) {
      try {
        response = await fetch(path, {
          ...options,
          headers,
          credentials: "include",
        });
      } catch {
        throw netErr;
      }
    } else {
      throw netErr;
    }
  }

  let json: any;
  try {
    json = await response.json();
  } catch {
    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}`);
    }
    return {} as T;
  }

  if (!response.ok) {
    const errorMsg = json?.error?.message || json?.error || "API Request Failed";
    throw new Error(errorMsg);
  }

  return json;
}
