"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// The two homepage options bring their own header and footer; every other page keeps the site's.
export function NotHome({ children }: { children: ReactNode }) {
  return /^\/look-(8|10)\/?$/.test(usePathname() ?? "") ? null : children;
}
