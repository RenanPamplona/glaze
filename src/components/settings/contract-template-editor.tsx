"use client";

import { useState } from "react";
import { Loader2, Save, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const DEFAULT_TEMPLATE = `MAKEUP ARTIST SERVICE AGREEMENT

This agreement is between [Your Business Name] ("Artist") and the client named above ("Client").

SERVICES
The Artist agrees to provide makeup artistry services as selected by the Client on the event date and location specified.

DEPOSIT & PAYMENT
A non-refundable deposit is required to reserve your date. The remaining balance is due 7 days prior to the event. Failure to pay the balance by the due date may result in cancellation of services.

CANCELLATION POLICY
Deposits are non-refundable. Cancellations made within 14 days of the event will be charged 50% of the remaining balance. Cancellations within 72 hours of the event will be charged the full balance.

RESCHEDULING
Rescheduling is subject to availability. The deposit may be transferred once to a new date within 12 months.

SKIN SENSITIVITIES & ALLERGIES
The Client is responsible for disclosing any known allergies, sensitivities, or skin conditions prior to the appointment. The Artist will not be held liable for any reactions to products used, provided that all disclosures were made prior to application.

PHOTOS & PORTFOLIO
The Artist reserves the right to photograph the Client for portfolio, social media, and promotional purposes unless the Client opts out in writing.

LATE ARRIVAL
Clients arriving more than 15 minutes late may result in a shortened appointment. Full fees still apply.

By signing below, the Client acknowledges they have read, understood, and agree to all terms of this agreement.`;

export function ContractTemplateEditor() {
  const [template, setTemplate] = useState(DEFAULT_TEMPLATE);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      // In mock mode, just simulate a save
      await new Promise((r) => setTimeout(r, 400));
      toast.success("Contract template saved");
    } catch {
      toast.error("Failed to save template");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setTemplate(DEFAULT_TEMPLATE);
    toast.info("Template reset to default");
  };

  return (
    <div className="space-y-4 max-w-2xl">
      <div className="space-y-1.5">
        <Label htmlFor="contractTemplate">Contract template</Label>
        <p className="text-xs text-muted-foreground">
          This template is used when generating contracts for new clients. You can customize it to match your business policies.
        </p>
        <Textarea
          id="contractTemplate"
          value={template}
          onChange={(e) => setTemplate(e.target.value)}
          rows={20}
          className="resize-y font-mono text-xs leading-relaxed"
        />
      </div>

      <div className="flex items-center gap-2">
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
              Save Template
            </>
          )}
        </Button>
        <Button variant="outline" onClick={handleReset}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset to Default
        </Button>
      </div>
    </div>
  );
}
