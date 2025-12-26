"use client"

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import axiosInstance from "@/lib/axiosInstance";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    let mounted = true;
    const check = async () => {
      try {
        await axiosInstance.get("auth/me");
        if (mounted) setAuthenticated(true);
      } catch (e) {
        if (mounted) setAuthenticated(false);
        if (mounted && !pathname?.startsWith("/auth")) router.push("/auth/login");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    check();
    return () => {
      mounted = false;
    };
  }, [pathname, router]);

  if (loading) return null;
  if (!authenticated && pathname?.startsWith("/auth")) return <>{children}</>;
  if (!authenticated) return null;
  return <>{children}</>;
}
