"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CalendarDays, CheckCircle2, Loader2, Mail, Phone, Save, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  createdAt?: string;
}

interface AuthResponse {
  authenticated?: boolean;
  success?: boolean;
  error?: string;
  user?: UserProfile;
}

export default function UserProfileForm() {
  const router = useRouter();
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(true);
  const [isSaving, setIsSaving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  React.useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const response = await fetch("/api/auth/me");
        const data = (await response.json()) as AuthResponse;

        if (!response.ok || !data.authenticated || !data.user) {
          if (active) router.replace("/login?redirect=/my-account/profile");
          return;
        }
        if (data.user.role !== "user") {
          if (active) router.replace("/admin");
          return;
        }

        if (active) {
          setProfile(data.user);
          setName(data.user.name);
          setPhone(data.user.phone ?? "");
        }
      } catch {
        if (active) setError("Could not load your profile. Please try again.");
      } finally {
        if (active) setIsLoading(false);
      }
    };

    void loadProfile();
    return () => {
      active = false;
    };
  }, [router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setIsSaving(true);

    try {
      const response = await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone }),
      });
      const data = (await response.json()) as AuthResponse;

      if (!response.ok || !data.success || !data.user) {
        setError(data.error || "Could not update your profile. Please try again.");
        return;
      }

      setProfile(data.user);
      setName(data.user.name);
      setPhone(data.user.phone ?? "");
      setSuccess("Your profile has been updated.");
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Loading profile">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-xl py-12 text-center" role="alert">
        <AlertCircle className="mx-auto mb-3 h-8 w-8 text-destructive" />
        <p className="text-sm text-muted-foreground">{error || "Your profile is unavailable."}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="border-b border-border/50 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <UserRound className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
            <p className="mt-1 text-sm text-muted-foreground">View and update your account details.</p>
          </div>
        </div>
      </header>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive" role="alert">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300" role="status">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <Card className="glass-card border-border/80">
        <CardHeader>
          <CardTitle className="text-lg">Personal information</CardTitle>
          <CardDescription>Your email address is used to sign in and cannot be changed here.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="profile-name" className="flex items-center gap-2">
                  <UserRound className="h-4 w-4 text-primary" />
                  Full name
                </Label>
                <Input
                  id="profile-name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  minLength={2}
                  maxLength={100}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="profile-email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary" />
                  Email address
                </Label>
                <Input id="profile-email" type="email" value={profile.email} readOnly dir="ltr" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="profile-phone" className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" />
                  Phone number
                </Label>
                <Input
                  id="profile-phone"
                  name="tel"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  maxLength={40}
                  dir="ltr"
                  placeholder="Add a phone number"
                />
              </div>

              {profile.createdAt && (
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-primary" />
                    Member since
                  </Label>
                  <p className="flex h-11 items-center rounded-xl border border-border/60 bg-surface-secondary/30 px-4 text-sm text-muted-foreground">
                    {new Date(profile.createdAt).toLocaleDateString()}
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-end border-t border-border/50 pt-5">
              <Button type="submit" disabled={isSaving || !name.trim()} className="min-w-36 gap-2">
                {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                <span>{isSaving ? "Saving..." : "Save changes"}</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
