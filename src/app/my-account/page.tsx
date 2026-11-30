"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Upload, Mic, Clock, ShieldCheck, CheckCircle2
} from "lucide-react";

export default function MyAccountOverview() {
  const [profile, setProfile] = React.useState<{ name: string; email: string; role: string; phone?: string } | null>(null);
  
  React.useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated && data.user) {
          setProfile(data.user);
        }
      });
  }, []);

  if (!profile) return null;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/50 pb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Welcome back, {profile.name.split(" ")[0]}</h1>
          <p className="text-muted-foreground mt-1 text-sm">Here's what's happening with your studio projects.</p>
        </div>
        <Button asChild className="gap-2 shadow-md hover:-translate-y-0.5 transition-transform">
          <Link href="/my-account/upload">
            <Upload className="w-4 h-4" />
            <span>New Upload</span>
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        
        <Card className="glass-card shadow-subtle border-border/80">
          <CardHeader className="pb-2">
            <CardDescription className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Total Recordings</CardDescription>
            <CardTitle className="text-3xl font-bold text-foreground flex items-center gap-2">
              <Mic className="w-6 h-6 text-primary" />
              <span>0</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Across all projects</p>
          </CardContent>
        </Card>

        <Card className="glass-card shadow-subtle border-border/80">
          <CardHeader className="pb-2">
            <CardDescription className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">In Progress</CardDescription>
            <CardTitle className="text-3xl font-bold text-foreground flex items-center gap-2">
              <Clock className="w-6 h-6 text-accent" />
              <span>0</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Currently being mastered</p>
          </CardContent>
        </Card>

        <Card className="glass-card shadow-subtle border-border/80">
          <CardHeader className="pb-2">
            <CardDescription className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Completed</CardDescription>
            <CardTitle className="text-3xl font-bold text-foreground flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              <span>0</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Ready for download</p>
          </CardContent>
        </Card>

      </div>

      <div className="mt-8 space-y-4">
        <h3 className="font-semibold text-lg text-foreground">Recent Activity</h3>
        <Card className="border border-border/50 bg-surface shadow-none">
          <CardContent className="p-12 flex flex-col items-center justify-center text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-surface-secondary flex items-center justify-center">
              <Mic className="w-5 h-5 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground font-medium">No recent activity found.</p>
            <p className="text-xs text-muted-foreground/70">Upload your first recording to get started.</p>
            <Button variant="outline" size="sm" asChild className="mt-2 text-xs">
              <Link href="/my-account/upload">Start a Project</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
