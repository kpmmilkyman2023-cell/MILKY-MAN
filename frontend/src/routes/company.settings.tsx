import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Settings, Lock, Bell, LogOut, Save } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { companyNav } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export const Route = createFileRoute("/company/settings")({
  head: () => ({ meta: [{ title: "Settings — D+ Milky Man" }] }),
  component: CompanySettingsPage,
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "New password must be at least 6 characters"),
  confirmNewPassword: z.string(),
}).refine(data => data.newPassword === data.confirmNewPassword, {
  path: ["confirmNewPassword"],
  message: "Passwords do not match",
});
type PasswordFormValues = z.infer<typeof passwordSchema>;

function CompanySettingsPage() {
  const navigate = useNavigate();
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [announcements, setAnnouncements] = useState(true);
  const [priceAlerts, setPriceAlerts] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
  });

  const onPasswordSubmit = async (values: PasswordFormValues) => {
    await new Promise((r) => setTimeout(r, 600));

    // Update in credentials database
    const userRaw = localStorage.getItem("mm_user");
    if (userRaw) {
      const user = JSON.parse(userRaw);
      const credRaw = localStorage.getItem(`cred_${user.email}`);
      if (credRaw) {
        const cred = JSON.parse(credRaw);
        if (cred.password !== values.currentPassword) {
          toast.error("Current password incorrect");
          return;
        }
        cred.password = values.newPassword;
        localStorage.setItem(`cred_${user.email}`, JSON.stringify(cred));
        toast.success("Password changed successfully!");
        reset();
      } else {
        toast.error("Error matching user account");
      }
    }
  };

  const handleSavePreferences = () => {
    toast.success("Notification preferences saved!");
  };

  const handleLogout = () => {
    localStorage.removeItem("mm_role");
    localStorage.removeItem("mm_user");
    toast.success("Signed out successfully");
    navigate({ to: "/company/login" });
  };

  return (
    <AppShell
      role="company"
      navItems={companyNav}
      title="Settings"
      breadcrumbs={[
        { label: "Home", to: "/company/dashboard" },
        { label: "Settings" },
      ]}
    >
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Notification Preferences */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center gap-2 mb-4 border-b border-border/60 pb-3">
            <Bell className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-bold text-foreground">Notification Preferences</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-0.5">
                <Label className="text-sm font-semibold">Order Status Updates</Label>
                <p className="text-xs text-muted-foreground">Receive real-time alerts when your order progress changes.</p>
              </div>
              <Checkbox checked={orderUpdates} onCheckedChange={(checked) => setOrderUpdates(!!checked)} />
            </div>

            <div className="flex items-start justify-between">
              <div className="space-y-0.5">
                <Label className="text-sm font-semibold">Announcements & Offers</Label>
                <p className="text-xs text-muted-foreground">Get notified about weekend sales, Ghee discounts, and admin broadcasts.</p>
              </div>
              <Checkbox checked={announcements} onCheckedChange={(checked) => setAnnouncements(!!checked)} />
            </div>

            <div className="flex items-start justify-between">
              <div className="space-y-0.5">
                <Label className="text-sm font-semibold">Price Change Alerts</Label>
                <p className="text-xs text-muted-foreground">Get notified immediately when milk or product prices are updated.</p>
              </div>
              <Checkbox checked={priceAlerts} onCheckedChange={(checked) => setPriceAlerts(!!checked)} />
            </div>

            <div className="pt-2 border-t border-border/60 flex justify-end">
              <Button
                onClick={handleSavePreferences}
                className="rounded-full bg-primary hover:bg-primary-glow text-white text-xs h-10 cursor-pointer"
              >
                Save Preferences
              </Button>
            </div>
          </div>
        </div>

        {/* Change Password Form */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center gap-2 mb-4 border-b border-border/60 pb-3">
            <Lock className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-bold text-foreground">Security & Password</h3>
          </div>
          
          <form onSubmit={handleSubmit(onPasswordSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input id="currentPassword" type="password" placeholder="••••••••" {...register("currentPassword")} />
              {errors.currentPassword && (
                <p className="text-xs text-destructive">{errors.currentPassword.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <Input id="newPassword" type="password" placeholder="••••••••" {...register("newPassword")} />
              {errors.newPassword && (
                <p className="text-xs text-destructive">{errors.newPassword.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
              <Input id="confirmNewPassword" type="password" placeholder="••••••••" {...register("confirmNewPassword")} />
              {errors.confirmNewPassword && (
                <p className="text-xs text-destructive">{errors.confirmNewPassword.message}</p>
              )}
            </div>

            <div className="pt-2 border-t border-border/60 flex justify-end">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-primary hover:bg-primary-glow text-white text-xs h-10 cursor-pointer"
              >
                <Save className="h-4 w-4 mr-1.5" />
                {isSubmitting ? "Updating..." : "Update Password"}
              </Button>
            </div>
          </form>
        </div>

        {/* Log Out Action */}
        <div className="rounded-3xl border border-destructive/20 bg-destructive/5 p-6 shadow-soft flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-foreground text-sm">Sign out of your session</h4>
            <p className="text-xs text-muted-foreground">Remember to place any pending stock orders before signing out.</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="destructive"
            className="rounded-full font-semibold cursor-pointer"
          >
            <LogOut className="h-4 w-4 mr-1.5" />
            Sign Out
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
