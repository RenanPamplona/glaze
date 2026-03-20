"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  // Cmd+N → navigate to clients page (which handles new client dialog)
  useEffect(() => {
    const handler = () => {
      router.push("/clients?new=1");
    };
    window.addEventListener("glaze:newClient", handler);
    return () => window.removeEventListener("glaze:newClient", handler);
  }, [router]);

  // Onboarding check: if user has no services, redirect to onboarding
  useEffect(() => {
    if (pathname === "/onboarding") return;
    fetch("/api/services")
      .then((r) => r.ok ? r.json() : null)
      .then((json) => {
        if (json && Array.isArray(json.data) && json.data.length === 0) {
          router.push("/onboarding");
        }
      })
      .catch(() => {}); // Fail silently; don't block dashboard
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen">
      <Sidebar />
      <div className="md:pl-[260px] flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
