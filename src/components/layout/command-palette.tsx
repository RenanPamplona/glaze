"use client";

import { useEffect, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Sparkles,
  Settings,
  User,
  Loader2,
} from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import type { Client } from "@/types";

const PAGES = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Clients", href: "/clients", icon: Users },
  { label: "Calendar", href: "/calendar", icon: CalendarDays },
  { label: "Day-of", href: "/day-of", icon: Sparkles },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [clients, setClients] = useState<Client[]>([]);
  const [loadingClients, setLoadingClients] = useState(false);
  const debouncedSearch = useDebounce(search, 250);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "n" && (e.metaKey || e.ctrlKey) && !open) {
        e.preventDefault();
        // Dispatch new client event
        window.dispatchEvent(new CustomEvent("glaze:newClient"));
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  // Fetch clients when searching
  useEffect(() => {
    if (!open) return;
    setLoadingClients(true);
    const params = new URLSearchParams();
    if (debouncedSearch) params.set("search", debouncedSearch);
    fetch(`/api/clients?${params.toString()}`)
      .then(r => r.ok ? r.json() : { data: [] })
      .then(json => setClients(json.data?.slice(0, 5) ?? []))
      .catch(() => setClients([]))
      .finally(() => setLoadingClients(false));
  }, [debouncedSearch, open]);

  const runCommand = useCallback(
    (command: () => void) => {
      onOpenChange(false);
      setSearch("");
      command();
    },
    [onOpenChange]
  );

  const handleOpenChange = (next: boolean) => {
    if (!next) setSearch("");
    onOpenChange(next);
  };

  return (
    <CommandDialog open={open} onOpenChange={handleOpenChange}>
      <CommandInput
        placeholder="Search clients, pages..."
        value={search}
        onValueChange={setSearch}
      />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          {PAGES.map((page) => (
            <CommandItem
              key={page.href}
              value={page.label}
              onSelect={() => runCommand(() => router.push(page.href))}
            >
              <page.icon className="mr-2 h-4 w-4" />
              <span>{page.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Clients">
          {loadingClients ? (
            <CommandItem disabled value="_loading">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Searching...
            </CommandItem>
          ) : clients.length > 0 ? (
            clients.map(client => (
              <CommandItem
                key={client.id}
                value={`${client.firstName} ${client.lastName} ${client.email}`}
                onSelect={() => runCommand(() => router.push(`/clients/${client.id}`))}
              >
                <User className="mr-2 h-4 w-4" />
                <span>{client.firstName} {client.lastName}</span>
                <span className="ml-2 text-xs text-muted-foreground capitalize">
                  {client.eventType}
                </span>
              </CommandItem>
            ))
          ) : (
            <CommandItem
              value="search-clients"
              onSelect={() => runCommand(() => router.push("/clients"))}
            >
              <Users className="mr-2 h-4 w-4" />
              <span>Browse all clients...</span>
            </CommandItem>
          )}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
