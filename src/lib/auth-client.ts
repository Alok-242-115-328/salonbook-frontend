import { createAuthClient } from "better-auth/react";
import { getStoredUser, setStoredUser, setToken } from "./api";
import type { AppUser, Role } from "./types";

const baseURL = process.env.NEXT_PUBLIC_SERVER_URL ;

export const authClient = createAuthClient({
  baseURL,
  fetchOptions: { credentials: "include" },
});

export const { signIn, signUp, signOut, useSession } = authClient;

export function sessionUser(session: unknown): AppUser | null {
  const data = session as { user?: Record<string, unknown> } | null;
  if (!data?.user) return null;
  const user = data.user;
  return {
    id: String(user.id ?? ""),
    name: String(user.name ?? ""),
    email: String(user.email ?? ""),
    image: (user.image as string | null | undefined) ?? null,
    role: user.role === "admin" ? "admin" : "customer",
    isBlocked: Boolean(user.isBlocked),
    phone: (user.phone as string | null | undefined) ?? null,
  };
}

export function dashboardPath(role: "admin" | "customer") {
  return role === "admin" ? "/dashboard/admin" : "/dashboard/customer";
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const segment = token.split(".")[1];
    if (!segment) return null;
    let base64 = segment.replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4) base64 += "=";
    return JSON.parse(atob(base64)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

// The backend appends ?token=JWT&role=... after Google OAuth. Persist these so
// guest/incognito sessions (where third-party cookies are blocked) still work.
export function captureCallbackUser(): AppUser | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");
  if (!token) return null;
  const roleParam = params.get("role");
  const payload = decodeJwtPayload(token);
  const role: Role = payload?.role === "admin" || roleParam === "admin" ? "admin" : "customer";
  const email = String(payload?.email ?? "");
  const user: AppUser = {
    id: String(payload?.id ?? payload?.sub ?? ""),
    name: String(payload?.name ?? (email ? email.split("@")[0] : "Customer")),
    email,
    image: null,
    role,
    isBlocked: false,
  };
  setToken(token);
  setStoredUser(user);
  try {
    window.sessionStorage.setItem("google_login_toast", "1");
  } catch {
    // Storage may be unavailable; the toast param is best-effort.
  }
  params.delete("token");
  params.delete("role");
  const query = params.toString();
  window.history.replaceState(
    {},
    "",
    `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
  );
  return user;
}

// Session (cookie) user when available, otherwise the token-backed fallback.
export function resolveAppUser(session: unknown): AppUser | null {
  const fromSession = sessionUser(session);
  if (typeof window === "undefined") return fromSession;
  // A fresh Google callback token in the URL always wins over stale state.
  return captureCallbackUser() ?? fromSession ?? getStoredUser();
}
