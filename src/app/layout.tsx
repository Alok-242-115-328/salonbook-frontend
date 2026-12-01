"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { resolveAppUser, useSession } from "@/lib/auth-client";
import { DashboardShell } from "@/components/dashboard-shell";
import { Loader } from "@/components/loader";
import { ProtectedRoute } from "@/components/protected-route";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { data, isPending } = useSession();
  const user = resolveAppUser(data);
  const [ready, setReady] = useState(false);
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    // localStorage-এ টোকেন আছে কি না চেক
    const token = localStorage.getItem("auth_token");
    setHasToken(!!token);

    // ৩.৫ সেকেন্ড পর ready
    const timer = setTimeout(() => setReady(true), 3500);
    return () => clearTimeout(timer);
  }, []);

  // যদি সেশন লোড হচ্ছে অথবা টোকেন না থাকে, তবে লোডার দেখান
  if (isPending && !ready) {
    return <Loader label="Preparing your dashboard..." />;
  }

  // যদি টোকেন না থাকে এবং সেশনও না থাকে, তবে সাইন-ইন পেজে পাঠান
  if (!hasToken && !user) {
    router.push("/auth/sign-in");
    return <Loader label="Redirecting to sign in..." />;
  }

  return (
    <ProtectedRoute>
      <DashboardShell role={user?.role ?? "customer"}>{children}</DashboardShell>
    </ProtectedRoute>
  );
}