"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { bindAll } from "@/lib/v2/site";
import { bindRails } from "./rails";

// Wires up the interactive parts of the server-rendered pages (cost
// calculator, problem filter, GRACE tabs, copy buttons, contact form,
// season chart) after each navigation.
export default function Binder() {
  const pathname = usePathname();
  useEffect(() => {
    bindAll();
    bindRails();
  }, [pathname]);
  return null;
}
