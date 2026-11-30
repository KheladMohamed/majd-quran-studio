"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Eye, ShieldCheck } from "lucide-react";

export function AdminViewerBar() {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = React.useState(false);

  React.useEffect(() => {
    // Only check if not already on an admin route
    if (pathname.startsWith("/admin")) {
      return;
    }

    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) {
          setIsAdmin(true);
        }
      })
      .catch(() => {});
  }, [pathname]);

  if (!isAdmin || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <aside
      aria-label="شريط معاينة العميل"
      className="fixed bottom-5 left-5 z-50 flex items-center gap-2.5 bg-slate-950/90 text-slate-100 px-4 py-2 rounded-full shadow-2xl border border-primary/40 text-xs backdrop-blur-md animate-in fade-in slide-in-from-bottom-2 duration-300"
    >
      <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
        <Eye className="w-3.5 h-3.5" />
        <span>وضع معاينة العميل</span>
      </div>

      <span className="text-slate-600">•</span>

      <Link
        href="/admin"
        className="inline-flex items-center gap-1 text-primary hover:text-emerald-300 font-semibold underline-offset-4 hover:underline"
      >
        <ShieldCheck className="w-3.5 h-3.5" />
        <span>لوحة التحكم</span>
      </Link>
    </aside>
  );
}
