"use client";

import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import type { User } from "@/types";

export function ProfileForm() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    businessName: "",
    bio: "",
    profileSlug: "",
  });

  useEffect(() => {
    fetch("/api/user")
      .then((r) => r.ok ? r.json() : null)
      .then((json) => {
        if (json?.data) {
          const u = json.data as User;
          setUser(u);
          setForm({
            name: u.name,
            businessName: u.businessName,
            bio: u.bio,
            profileSlug: u.profileSlug,
          });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/user", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Profile saved");
    } catch {
      toast.error("Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-lg">
      <div className="space-y-1.5">
        <Label htmlFor="name">Your name</Label>
        <Input
          id="name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Sophia Rivera"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="businessName">Business name</Label>
        <Input
          id="businessName"
          value={form.businessName}
          onChange={(e) => setForm({ ...form, businessName: e.target.value })}
          placeholder="Sophia Rivera Artistry"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="profileSlug">Booking page URL</Label>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground shrink-0">glaze.app/</span>
          <Input
            id="profileSlug"
            value={form.profileSlug}
            onChange={(e) =>
              setForm({
                ...form,
                profileSlug: e.target.value
                  .toLowerCase()
                  .replace(/[^a-z0-9-]/g, "-")
                  .replace(/-+/g, "-"),
              })
            }
            placeholder="sophia-rivera"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Clients will book at glaze.app/{form.profileSlug || "your-slug"}
        </p>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={user?.email ?? ""}
          disabled
          className="opacity-60"
        />
        <p className="text-xs text-muted-foreground">
          Email cannot be changed here. Manage via your auth provider.
        </p>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="bio">Bio</Label>
        <Textarea
          id="bio"
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
          placeholder="A brief description of your work and specialty…"
          rows={4}
          className="resize-none"
        />
        <p className="text-xs text-muted-foreground">
          Shown on your public booking page.
        </p>
      </div>

      <Button
        onClick={handleSave}
        disabled={saving}
        className="bg-glaze-primary text-white hover:bg-glaze-primary-dark"
      >
        {saving ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving…
          </>
        ) : (
          <>
            <Save className="mr-2 h-4 w-4" />
            Save Profile
          </>
        )}
      </Button>
    </div>
  );
}
