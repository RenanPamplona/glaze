"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Loader2, Pencil, Check, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { SERVICE_CATEGORIES } from "@/lib/constants";
import type { Service } from "@/types";

const DURATION_OPTIONS = [30, 45, 60, 90, 120, 150, 180];

function formatDuration(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m}min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}min`;
}

interface ServiceRowProps {
  service: Service;
  onUpdate: (id: string, updates: Partial<Service>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

function ServiceRow({ service, onUpdate, onDelete }: ServiceRowProps) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: service.name,
    duration: service.duration,
    price: service.price,
    depositAmount: service.depositAmount,
  });

  const handleSave = async () => {
    setSaving(true);
    try {
      await onUpdate(service.id, form);
      setEditing(false);
      toast.success("Service updated");
    } catch {
      toast.error("Failed to update service");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setForm({
      name: service.name,
      duration: service.duration,
      price: service.price,
      depositAmount: service.depositAmount,
    });
    setEditing(false);
  };

  return (
    <motion.div
      layout
      className="rounded-lg border border-border bg-card p-4"
    >
      {editing ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 space-y-1.5">
              <Label className="text-xs">Service name</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="h-8 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Duration</Label>
              <Select
                value={String(form.duration)}
                onValueChange={(v) => { if (v) setForm({ ...form, duration: Number(v) }); }}
              >
                <SelectTrigger className="h-8 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DURATION_OPTIONS.map((d) => (
                    <SelectItem key={d} value={String(d)}>
                      {formatDuration(d)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Price ($)</Label>
              <Input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                className="h-8 text-sm"
                min="0"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Deposit ($)</Label>
              <Input
                type="number"
                value={form.depositAmount}
                onChange={(e) => setForm({ ...form, depositAmount: Number(e.target.value) })}
                className="h-8 text-sm"
                min="0"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={handleSave}
              disabled={saving}
              className="h-7 text-xs bg-glaze-primary text-white hover:bg-glaze-primary-dark"
            >
              {saving ? <Loader2 className="h-3 w-3 animate-spin" /> : <Check className="h-3 w-3" />}
              <span className="ml-1">Save</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleCancel} className="h-7 text-xs">
              <X className="h-3 w-3 mr-1" />
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-sm font-medium text-foreground">{service.name}</p>
              <Badge variant="secondary" className="text-xs capitalize">
                {SERVICE_CATEGORIES[service.category]}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              {formatDuration(service.duration)} · ${service.price} · ${service.depositAmount} deposit
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Switch
              checked={service.isActive}
              onCheckedChange={(checked) => onUpdate(service.id, { isActive: checked })}
            />
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-foreground"
              onClick={() => setEditing(true)}
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  />
                }
              >
                <Trash2 className="h-3.5 w-3.5" />
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete service?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete &quot;{service.name}&quot;. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => onDelete(service.id)}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export function ServicesManager() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingNew, setAddingNew] = useState(false);
  const [newForm, setNewForm] = useState({
    name: "",
    duration: 90,
    price: 150,
    depositAmount: 50,
    category: "bridal" as Service["category"],
  });
  const [creating, setCreating] = useState(false);

  const fetchServices = async () => {
    const res = await fetch("/api/services");
    if (res.ok) {
      const json = await res.json();
      setServices(json.data ?? []);
    }
  };

  useEffect(() => {
    fetchServices().finally(() => setLoading(false));
  }, []);

  const handleUpdate = async (id: string, updates: Partial<Service>) => {
    const res = await fetch(`/api/services/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error("Failed");
    const json = await res.json();
    setServices((prev) => prev.map((s) => (s.id === id ? json.data : s)));
    if (updates.isActive !== undefined) {
      toast.success(updates.isActive ? "Service activated" : "Service deactivated");
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/services/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to delete service");
      return;
    }
    setServices((prev) => prev.filter((s) => s.id !== id));
    toast.success("Service deleted");
  };

  const handleCreate = async () => {
    if (!newForm.name.trim()) {
      toast.error("Service name is required");
      return;
    }
    setCreating(true);
    try {
      const res = await fetch("/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newForm, description: "" }),
      });
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      setServices((prev) => [...prev, json.data]);
      setAddingNew(false);
      setNewForm({ name: "", duration: 90, price: 150, depositAmount: 50, category: "bridal" });
      toast.success("Service created");
    } catch {
      toast.error("Failed to create service");
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-lg">
      <AnimatePresence>
        {services.map((service) => (
          <ServiceRow
            key={service.id}
            service={service}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ))}
      </AnimatePresence>

      {/* Add new service */}
      <AnimatePresence>
        {addingNew && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-lg border-2 border-dashed border-glaze-primary/30 bg-glaze-primary/5 p-4 space-y-3"
          >
            <p className="text-sm font-medium text-glaze-primary">New service</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 space-y-1.5">
                <Label className="text-xs">Service name</Label>
                <Input
                  value={newForm.name}
                  onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
                  placeholder="Bridal Glam"
                  className="h-8 text-sm"
                  autoFocus
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Category</Label>
                <Select
                  value={newForm.category}
                  onValueChange={(v) => { if (v) setNewForm({ ...newForm, category: v as Service["category"] }); }}
                >
                  <SelectTrigger className="h-8 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(SERVICE_CATEGORIES).map(([k, v]) => (
                      <SelectItem key={k} value={k}>{v}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Duration</Label>
                <Select
                  value={String(newForm.duration)}
                  onValueChange={(v) => { if (v) setNewForm({ ...newForm, duration: Number(v) }); }}
                >
                  <SelectTrigger className="h-8 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DURATION_OPTIONS.map((d) => (
                      <SelectItem key={d} value={String(d)}>
                        {formatDuration(d)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Price ($)</Label>
                <Input
                  type="number"
                  value={newForm.price}
                  onChange={(e) => setNewForm({ ...newForm, price: Number(e.target.value) })}
                  className="h-8 text-sm"
                  min="0"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Deposit ($)</Label>
                <Input
                  type="number"
                  value={newForm.depositAmount}
                  onChange={(e) => setNewForm({ ...newForm, depositAmount: Number(e.target.value) })}
                  className="h-8 text-sm"
                  min="0"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                onClick={handleCreate}
                disabled={creating}
                className="h-7 text-xs bg-glaze-primary text-white hover:bg-glaze-primary-dark"
              >
                {creating ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : <Check className="h-3 w-3 mr-1" />}
                Create service
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setAddingNew(false)}
                className="h-7 text-xs"
              >
                Cancel
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!addingNew && (
        <Button
          variant="outline"
          onClick={() => setAddingNew(true)}
          className="w-full border-dashed"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add service
        </Button>
      )}
    </div>
  );
}
