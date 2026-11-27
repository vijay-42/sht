"use client";

import { usePathname } from "next/navigation";

/** Hides the site header/footer on standalone pages such as the QR visiting card. */
export default function ChromeGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/qr" || pathname.startsWith("/qr/")) return null;
  return <>{children}</>;
}
