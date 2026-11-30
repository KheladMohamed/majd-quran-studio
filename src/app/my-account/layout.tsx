"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Mic, 
  Upload, 
  History, 
  Bell, 
  User, 
  Settings,
  LogOut,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Overview", href: "/my-account", icon: LayoutDashboard },
  { name: "My Recordings", href: "/my-account/recordings", icon: Mic },
  { name: "New Upload", href: "/my-account/upload", icon: Upload },
  { name: "Recording History", href: "/my-account/history", icon: History },
  { name: "Notifications", href: "/my-account/notifications", icon: Bell },
  { name: "My Profile", href: "/my-account/profile", icon: User },
  { name: "Account Settings", href: "/my-account/settings", icon: Settings },
];

export default function MyAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (!data.authenticated) {
          router.push("/login?redirect=/my-account");
        } else {
          setLoading(false);
        }
      })
      .catch(() => {
        router.push("/login?redirect=/my-account");
      });
  }, [router]);

  const handleLogout = async () => {
    if (!confirm("Are you sure you want to log out?")) return;
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch {
      router.push("/login");
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-8 py-8 md:py-12 flex flex-col md:flex-row gap-8 relative z-10" dir="ltr">
      
      {/* Mobile Sidebar Toggle */}
      <div className="md:hidden flex items-center justify-between mb-4">
        <h2 className="font-heading font-bold text-xl text-foreground">Client Portal</h2>
        <Button variant="outline" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "w-full md:w-64 shrink-0 flex flex-col gap-2",
        isSidebarOpen ? "block" : "hidden md:flex"
      )}>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:bg-surface-secondary hover:text-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium text-destructive hover:bg-destructive/10 text-left w-full mt-4"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0">
        <div className="glass-card rounded-2xl p-6 md:p-8 min-h-[500px]">
          {children}
        </div>
      </main>

    </div>
  );
}
