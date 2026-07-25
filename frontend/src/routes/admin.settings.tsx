import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { adminNav } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Save, ShieldAlert, Settings, Bell, HelpCircle } from "lucide-react";

import { useEffect } from "react";

export const Route = createFileRoute("/admin/settings")({
  head: () => ({ meta: [{ title: "System Settings — D+ Milky Man" }] }),
  component: AdminSettings,
});

function AdminSettings() {
  const [storeName, setStoreName] = useState("D+ Milky Man");
  const [contactEmail, setContactEmail] = useState("admin@milkyman.in");
  const [threshold, setThreshold] = useState("1000");
  const [autoApprove, setAutoApprove] = useState(false);
  const [gstRate, setGstRate] = useState("5");
  const [deliveryCharge, setDeliveryCharge] = useState("150");
  const [freeDeliveryThreshold, setFreeDeliveryThreshold] = useState("2000");

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("mm_settings");
    if (saved) {
      const data = JSON.parse(saved);
      setStoreName(data.storeName ?? "D+ Milky Man");
      setContactEmail(data.contactEmail ?? "admin@milkyman.in");
      setThreshold(data.threshold ?? "1000");
      setAutoApprove(data.autoApprove ?? false);
      setGstRate(data.gstRate ?? "5");
      setDeliveryCharge(data.deliveryCharge ?? "150");
      setFreeDeliveryThreshold(data.freeDeliveryThreshold ?? "2000");
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const settings = {
      storeName,
      contactEmail,
      threshold,
      autoApprove,
      gstRate,
      deliveryCharge,
      freeDeliveryThreshold
    };
    localStorage.setItem("mm_settings", JSON.stringify(settings));
    localStorage.setItem("mm_auto_approve", autoApprove.toString());
    toast.success("Settings saved successfully!");
  };

  return (
    <AppShell
      role="admin"
      navItems={adminNav}
      title="Settings"
      breadcrumbs={[
        { label: "Admin", to: "/admin/dashboard" },
        { label: "Settings" },
      ]}
    >
      <div className="max-w-2xl space-y-6">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="mb-6 flex items-center gap-3">
            <Settings className="h-5 w-5 text-primary" />
            <div>
              <h3 className="font-display text-lg font-bold">General Settings</h3>
              <p className="text-xs text-muted-foreground">Configure application branding, pricing, support and taxes.</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium">Store Name</label>
              <Input value={storeName} onChange={(e) => setStoreName(e.target.value)} />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Support Contact Email</label>
              <Input type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Minimum Order Amount (₹)</label>
              <Input type="number" value={threshold} onChange={(e) => setThreshold(e.target.value)} />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">GST Rate (%)</label>
              <Input type="number" step="0.1" value={gstRate} onChange={(e) => setGstRate(e.target.value)} />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Standard Delivery Charge (₹)</label>
              <Input type="number" value={deliveryCharge} onChange={(e) => setDeliveryCharge(e.target.value)} />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Free Delivery Threshold Amount (₹)</label>
              <Input type="number" value={freeDeliveryThreshold} onChange={(e) => setFreeDeliveryThreshold(e.target.value)} />
            </div>

            <div className="flex items-center justify-between rounded-xl bg-secondary/20 p-4 border border-border mt-6">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold">Auto-approve Distributor Registrations</p>
                <p className="text-xs text-muted-foreground">Automatically approve new companies without verification.</p>
              </div>
              <input
                type="checkbox"
                checked={autoApprove}
                onChange={(e) => setAutoApprove(e.target.checked)}
                className="h-5 w-5 accent-primary cursor-pointer"
              />
            </div>

            <div className="pt-4 flex justify-end">
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-white gap-2 px-6 rounded-full">
                <Save className="h-4 w-4" /> Save Settings
              </Button>
            </div>
          </form>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center gap-3">
            <ShieldAlert className="h-5 w-5 text-warning" />
            <div>
              <h3 className="font-display text-sm font-bold text-foreground">Security Controls</h3>
              <p className="text-xs text-muted-foreground">Manage administrators and database access rights.</p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
