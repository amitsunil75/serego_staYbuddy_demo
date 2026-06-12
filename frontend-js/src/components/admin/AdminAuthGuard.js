"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { canAccessPath } from "@/lib/screen-access";

export function AdminAuthGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const allowedScreens = useAuthStore((s) => s.allowedScreens);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const unsub = useAuthStore.persist.onFinishHydration(() => setHydrated(true));
    setHydrated(useAuthStore.persist.hasHydrated());
    return unsub;
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }
    if (!canAccessPath(pathname, allowedScreens)) {
      router.replace("/admin");
    }
  }, [hydrated, isAuthenticated, pathname, allowedScreens, router]);

  if (!hydrated) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#4318FF] border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) return null;
  return children;
}
