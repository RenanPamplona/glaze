"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Wrench, Calendar, FileText, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProfileForm } from "@/components/settings/profile-form";
import { ServicesManager } from "@/components/settings/services-manager";
import { BookingSettings } from "@/components/settings/booking-settings";
import { ContractTemplateEditor } from "@/components/settings/contract-template-editor";
import { BillingSection } from "./billing-section";

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "services", label: "Services", icon: Wrench },
  { id: "booking", label: "Booking", icon: Calendar },
  { id: "contract", label: "Contract", icon: FileText },
  { id: "billing", label: "Billing", icon: CreditCard },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabId>("profile");

  const activeData = TABS.find((t) => t.id === activeTab);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Page header */}
      <div>
        <h1 className="font-heading text-3xl font-semibold text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your profile, services, and preferences.
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar nav — vertical on desktop, horizontal scroll on mobile */}
        <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0 lg:w-44 lg:shrink-0">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-all whitespace-nowrap",
                  isActive
                    ? "bg-glaze-primary/10 text-glaze-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground mb-6">
              {activeData?.label}
            </h2>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "profile" && <ProfileForm />}
              {activeTab === "services" && <ServicesManager />}
              {activeTab === "booking" && <BookingSettings />}
              {activeTab === "contract" && <ContractTemplateEditor />}
              {activeTab === "billing" && <BillingSection />}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
