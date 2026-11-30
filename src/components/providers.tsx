"use client";

import { useEffect } from "react";
import { ThemeProvider } from "next-themes";
import { Toaster, toast } from "sonner";
import { apiRequest, setToken } from "@/lib/api";
import { captureCallbackUser, useSession } from "@/lib/auth-client";

function AuthTokenSync() {
  const { data, isPending } = useSession();

  useEffect(() => {
    if (isPending) return;
    if (!data) return; // Keep any JWT obtained when cross-site cookies were blocked.
    apiRequest<{ success: boolean; token: string }>("/api/session/token", { method: "POST" })
      .then((result) => setToken(result.token))
      .catch(() => undefined);
  }, [data, isPending]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const flagged = window.sessionStorage.getItem("google_login_toast") === "1";
    if (params.get("from") !== "google" && !flagged) return;
    captureCallbackUser();
    try {
      window.sessionStorage.removeItem("google_login_toast");
    } catch {
      // ignore
    }
    toast.success("Successfully logged in with Google.");
    params.delete("from");
    const query = params.toString();
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
    );
  }, []);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
      <AuthTokenSync />
      <Toaster richColors closeButton position="top-right" theme="system" />
      {children}
    </ThemeProvider>
  );
}
