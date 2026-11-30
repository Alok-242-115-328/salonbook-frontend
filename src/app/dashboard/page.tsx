"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { resolveAppUser, dashboardPath, useSession } from "@/lib/auth-client";
import { Loader } from "@/components/loader";
import { ProtectedRoute } from "@/components/protected-route";

function RedirectToRole() {
  const { data } = useSession();
  const user = resolveAppUser(data);
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace(dashboardPath(user.role));
  }, [user?.id, user?.role, router]);

  return <Loader label="Opening your dashboard..." />;
}

export default function DashboardIndexPage() {
  return <ProtectedRoute><RedirectToRole /></ProtectedRoute>;
}
