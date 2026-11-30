"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { setToken } from "@/lib/api";
import { dashboardPath } from "@/lib/auth-client";

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");
    const role = searchParams.get("role") as "admin" | "customer" | null;

    if (token && role) {
      setToken(token); // JWT টোকেন সেভ
      toast.success("Logged in successfully!");
      router.push(dashboardPath(role)); // ড্যাশবোর্ডে পাঠান
    } else {
      toast.error("Authentication failed. Please try again.");
      router.push("/auth/sign-in");
    }
  }, [router, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-lg">Completing authentication...</p>
    </div>
  );
}