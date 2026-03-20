"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { ThemeToggle } from "./theme-toggle";
import { CommandPalette } from "./command-palette";
import { SidebarContent } from "./sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const BREADCRUMB_MAP: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/clients": "Clients",
  "/calendar": "Calendar",
  "/day-of": "Day-of",
  "/settings": "Settings",
  "/pricing": "Pricing",
};

function getBreadcrumb(pathname: string): string {
  if (BREADCRUMB_MAP[pathname]) return BREADCRUMB_MAP[pathname];
  const base = "/" + pathname.split("/").filter(Boolean)[0];
  return BREADCRUMB_MAP[base] || "Dashboard";
}

export function Header() {
  const pathname = usePathname();
  const [commandOpen, setCommandOpen] = useState(false);
  const breadcrumb = getBreadcrumb(pathname);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/80 backdrop-blur-sm px-4 md:px-6">
        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-9 w-9"
              />
            }
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Open menu</span>
          </SheetTrigger>
          <SheetContent side="left" className="w-[260px] p-0">
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <SidebarContent />
          </SheetContent>
        </Sheet>

        {/* Breadcrumb */}
        <div className="flex-1">
          <h1 className="text-lg font-semibold text-foreground">
            {breadcrumb}
          </h1>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCommandOpen(true)}
            className="flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="pointer-events-none hidden h-5 select-none items-center gap-0.5 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:flex">
              <span className="text-xs">&#8984;</span>K
            </kbd>
          </button>

          <ThemeToggle />

          <Avatar className="h-8 w-8 md:hidden">
            <AvatarFallback className="bg-glaze-primary/10 text-glaze-primary text-xs font-medium">
              SA
            </AvatarFallback>
          </Avatar>
        </div>
      </header>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </>
  );
}
