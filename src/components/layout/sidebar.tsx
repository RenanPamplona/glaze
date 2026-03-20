"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Sparkles,
  Settings,
  LogOut,
  ChevronsUpDown,
  Crown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const ICON_MAP = {
  LayoutDashboard,
  Users,
  CalendarDays,
  Sparkles,
  Settings,
} as const;

type IconName = keyof typeof ICON_MAP;

interface NavItem {
  label: string;
  href: string;
  icon: IconName;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Clients", href: "/clients", icon: "Users" },
  { label: "Calendar", href: "/calendar", icon: "CalendarDays" },
  { label: "Day-of", href: "/day-of", icon: "Sparkles" },
];

const BOTTOM_ITEMS: NavItem[] = [
  { label: "Settings", href: "/settings", icon: "Settings" },
];

function NavLink({ item, pathname, badge }: { item: NavItem; pathname: string; badge?: number }) {
  const Icon = ICON_MAP[item.icon];
  const isActive =
    pathname === item.href || pathname.startsWith(`${item.href}/`);

  return (
    <Link
      href={item.href}
      className={cn(
        "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
        isActive
          ? "bg-glaze-primary/10 text-glaze-primary border-l-2 border-glaze-primary -ml-[1px]"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      <Icon
        className={cn(
          "h-4 w-4 shrink-0 transition-colors duration-200",
          isActive ? "text-glaze-primary" : "text-muted-foreground group-hover:text-foreground"
        )}
      />
      <span className="flex-1">{item.label}</span>
      {badge !== undefined && badge > 0 && (
        <span className="ml-auto text-xs bg-glaze-primary/15 text-glaze-primary rounded-full px-1.5 py-0.5 min-w-[20px] text-center leading-none font-medium">
          {badge}
        </span>
      )}
    </Link>
  );
}

export function SidebarContent() {
  const pathname = usePathname();
  const [clientCount, setClientCount] = useState<number | undefined>(undefined);
  const [user, setUser] = useState<{ name: string; email: string; plan: string } | null>(null);

  useEffect(() => {
    fetch('/api/clients')
      .then(r => r.ok ? r.json() : null)
      .then(json => {
        if (json?.data) setClientCount(json.data.length);
      })
      .catch(() => {});

    fetch('/api/user')
      .then(r => r.ok ? r.json() : null)
      .then(json => {
        if (json?.data) {
          setUser({ name: json.data.name, email: json.data.email, plan: json.data.plan });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="px-6 py-6">
        <Link href="/dashboard" className="flex flex-col">
          <span className="font-heading text-2xl font-semibold tracking-tight text-glaze-primary">
            Glaze
          </span>
          <span className="text-xs text-muted-foreground mt-0.5">
            From trial to wedding day
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            pathname={pathname}
            badge={item.href === '/clients' ? clientCount : undefined}
          />
        ))}

        <Separator className="my-4" />

        {BOTTOM_ITEMS.map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} />
        ))}
      </nav>

      {/* Upgrade link for free users */}
      {user?.plan === 'free' && (
        <div className="px-3 pb-2">
          <Link
            href="/pricing"
            className="flex items-center gap-2 rounded-lg border border-glaze-primary/20 bg-glaze-primary/5 px-3 py-2 text-sm text-glaze-primary hover:bg-glaze-primary/10 transition-colors"
          >
            <Crown className="h-3.5 w-3.5 shrink-0" />
            <span className="font-medium">Upgrade to Pro</span>
          </Link>
        </div>
      )}

      {/* User info */}
      <div className="border-t border-border p-3">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted" />
            }
          >
            <Avatar className="h-8 w-8 shrink-0">
              <AvatarFallback className="bg-glaze-primary/10 text-glaze-primary text-xs font-medium">
                {user ? `${user.name.split(' ')[0]?.[0] ?? ''}${user.name.split(' ')[1]?.[0] ?? ''}`.toUpperCase() : '??'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {user?.name ?? 'Loading…'}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {user?.email ?? ''}
              </p>
            </div>
            <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-[240px]">
            <DropdownMenuItem render={<Link href="/settings" />}>
              <Settings className="mr-2 h-4 w-4" />
              Profile & Settings
            </DropdownMenuItem>
            {user?.plan !== 'pro' && (
              <DropdownMenuItem render={<Link href="/pricing" />}>
                <Crown className="mr-2 h-4 w-4" />
                Upgrade to Pro
                <Badge variant="secondary" className="ml-auto text-xs bg-glaze-primary/10 text-glaze-primary border-0">
                  $19/mo
                </Badge>
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-[260px] md:flex-col md:fixed md:inset-y-0 border-r border-border bg-card">
      <SidebarContent />
    </aside>
  );
}
