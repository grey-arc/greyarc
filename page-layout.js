"use client";

import { usePathname } from "next/navigation";
import SiteHeader from "@/components/v2/SiteHeader";
import Binder from "@/components/v2/Binder";

// Public pages get the Dec 2026 design (scoped under .v2 so the admin
// dashboard keeps its own styles). Admin pages render bare.
export default function PageLayout({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  if (isAdmin) return <>{children}</>;
  return (
    <div className="v2" id="v2root">
      <SiteHeader />
      {children}
      <Binder />
    </div>
  );
}
