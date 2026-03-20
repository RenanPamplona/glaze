"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const isMock = process.env.NEXT_PUBLIC_MOCK_SERVICES === "true";

export default function SignInPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDemoLogin = async () => {
    setLoading(true);
    // Small delay for UX feedback
    await new Promise((r) => setTimeout(r, 500));
    router.push("/dashboard");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isMock) {
      handleDemoLogin();
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left — Branding */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #C9A96E, #E8A8B8)" }}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-20 h-64 w-64 rounded-full border border-white/40" />
          <div className="absolute bottom-20 right-20 h-40 w-40 rounded-full border border-white/40" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full border border-white/20" />
        </div>

        <div className="relative z-10 text-center px-8">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h1 className="font-heading text-5xl font-light text-white mb-4">Glaze</h1>
          <p className="text-white/80 text-lg max-w-xs leading-relaxed">
            From trial to wedding day, all in one place.
          </p>
          <div className="mt-12 space-y-4 text-left max-w-xs mx-auto">
            {[
              "Client cards with skin notes",
              "Look boards & trial photos",
              "Digital contracts & deposits",
              "Day-of dashboard",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-white/90">
                <div className="h-1 w-1 rounded-full bg-white/80" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right — Form */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-background"
      >
        {/* Mobile logo */}
        <div className="lg:hidden mb-8 text-center">
          <h1 className="font-heading text-3xl font-semibold text-glaze-primary">Glaze</h1>
          <p className="text-sm text-muted-foreground mt-1">From trial to wedding day</p>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">Welcome back</h2>
            <p className="text-sm text-muted-foreground mt-1">Sign in to your account</p>
          </div>

          {isMock && (
            <div className="mb-6 rounded-lg border border-glaze-primary/20 bg-glaze-primary/5 p-4">
              <p className="text-xs text-muted-foreground mb-3 font-medium">
                Demo mode — no account needed
              </p>
              <Button
                className="w-full bg-glaze-primary text-white hover:bg-glaze-primary-dark"
                onClick={handleDemoLogin}
                disabled={loading}
              >
                {loading ? (
                  "Loading..."
                ) : (
                  <>
                    Continue as Sophia Rivera (Demo)
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          )}

          {isMock && (
            <div className="flex items-center gap-3 mb-6">
              <Separator className="flex-1" />
              <span className="text-xs text-muted-foreground">or sign in with email</span>
              <Separator className="flex-1" />
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                disabled={isMock}
                className={isMock ? "opacity-50" : ""}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  disabled={isMock}
                  className={isMock ? "opacity-50 pr-10" : "pr-10"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {!isMock && (
              <Button type="submit" className="w-full bg-glaze-primary text-white hover:bg-glaze-primary-dark">
                Sign in
              </Button>
            )}
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="text-glaze-primary hover:text-glaze-primary-dark font-medium transition-colors"
            >
              Sign up free
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
