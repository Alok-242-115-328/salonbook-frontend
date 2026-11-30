"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { getStoredUser } from "@/lib/api";
import { captureCallbackUser, dashboardPath } from "@/lib/auth-client";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const user = captureCallbackUser() ?? getStoredUser();
    if (user) {
      try {
        window.sessionStorage.removeItem("google_login_toast");
      } catch {
        // ignore
      }
      toast.success("Logged in successfully!");
      router.replace(dashboardPath(user.role));
    } else {
      toast.error("Authentication failed. Please try again.");
      router.replace("/auth/sign-in");
    }
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-lg">Completing authentication...</p>
    </div>
  );
}
