import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Save, User, Building, MapPin, Shield } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { companyNav } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/company/profile")({
  head: () => ({ meta: [{ title: "Company Profile — D+ Milky Man" }] }),
  component: CompanyProfilePage,
});

const schema = z.object({
  companyName: z.string().trim().min(2, "Company name is required"),
  ownerName: z.string().trim().min(2, "Owner name is required"),
  location: z.string().trim().min(2, "Location is required"),
  password: z.string().optional().or(z.literal("")),
});
type FormValues = z.infer<typeof schema>;

function CompanyProfilePage() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const userRaw = localStorage.getItem("mm_user");
    if (userRaw) {
      const user = JSON.parse(userRaw);
      // Fetch credential details for registration info
      const credRaw = localStorage.getItem(`cred_${user.email}`);
      const cred = credRaw ? JSON.parse(credRaw) : {};
      
      setProfile({
        email: user.email,
        companyName: user.name,
        ownerName: cred.owner || "Rajesh Kumar",
        location: cred.location || "Mumbai, MH",
        registeredAt: cred.registeredAt || "2026-06-12",
        status: cred.status || "approved",
      });
    }
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  useEffect(() => {
    if (profile) {
      setValue("companyName", profile.companyName);
      setValue("ownerName", profile.ownerName);
      setValue("location", profile.location);
    }
  }, [profile, setValue]);

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 600));

    // Update localStorage user session details
    const userRaw = localStorage.getItem("mm_user");
    if (userRaw) {
      const user = JSON.parse(userRaw);
      user.name = values.companyName;
      localStorage.setItem("mm_user", JSON.stringify(user));

      // Update credential info
      const credRaw = localStorage.getItem(`cred_${user.email}`);
      if (credRaw) {
        const cred = JSON.parse(credRaw);
        cred.name = values.companyName;
        cred.owner = values.ownerName;
        cred.location = values.location;
        if (values.password) {
          cred.password = values.password;
        }
        localStorage.setItem(`cred_${user.email}`, JSON.stringify(cred));
      }
    }

    toast.success("Profile updated successfully!");
  };

  if (!profile) return null;

  return (
    <AppShell
      role="company"
      navItems={companyNav}
      title="Company Profile"
      breadcrumbs={[
        { label: "Home", to: "/company/dashboard" },
        { label: "Profile" },
      ]}
    >
      <div className="max-w-3xl mx-auto grid gap-6 md:grid-cols-3">
        {/* Read-Only Status & Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground font-display text-2xl font-bold">
              {profile.companyName.charAt(0)}
            </div>
            <div>
              <h3 className="font-display font-bold text-lg">{profile.companyName}</h3>
              <p className="text-xs text-muted-foreground">{profile.email}</p>
            </div>
            
            <div className="border-t border-border/60 pt-4 space-y-3 text-left text-sm">
              <div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Status</span>
                <div className="mt-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success/15 text-success text-xs font-semibold">
                    <Shield className="h-3.5 w-3.5" /> Approved
                  </span>
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Registered On</span>
                <p className="font-semibold text-foreground mt-0.5">{profile.registeredAt}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <div className="md:col-span-2">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
            <h3 className="font-display text-lg font-bold text-foreground mb-4">Edit Company Information</h3>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="companyName" className="flex items-center gap-1.5">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  Company Name
                </Label>
                <Input id="companyName" {...register("companyName")} />
                {errors.companyName && (
                  <p className="text-xs text-destructive">{errors.companyName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="ownerName" className="flex items-center gap-1.5">
                  <User className="h-4 w-4 text-muted-foreground" />
                  Owner Name
                </Label>
                <Input id="ownerName" {...register("ownerName")} />
                {errors.ownerName && (
                  <p className="text-xs text-destructive">{errors.ownerName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="location" className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  Location
                </Label>
                <Input id="location" {...register("location")} />
                {errors.location && (
                  <p className="text-xs text-destructive">{errors.location.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Change Password (Leave blank to keep current)</Label>
                <Input id="password" type="password" placeholder="••••••••" {...register("password")} />
                {errors.password && (
                  <p className="text-xs text-destructive">{errors.password.message}</p>
                )}
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-full bg-primary hover:bg-primary-glow text-white font-semibold w-full sm:w-auto px-6 h-11 cursor-pointer"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
