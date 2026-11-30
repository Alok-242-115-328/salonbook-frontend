"use client";

import { useEffect, useState } from "react";
import { resolveAppUser, useSession } from "@/lib/auth-client";
import { DashboardShell } from "@/components/dashboard-shell";
import { Loader } from "@/components/loader";
import { ProtectedRoute } from "@/components/protected-route";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data, isPending } = useSession();
  const user = resolveAppUser(data);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 3500);
    return () => clearTimeout(timer);
  }, []);

  if (isPending && !ready) return <Loader label="Preparing your dashboard..." />;

  return (
    <ProtectedRoute>
      <DashboardShell role={user?.role ?? "customer"}>{children}</DashboardShell>
    </ProtectedRoute>
  );
}
