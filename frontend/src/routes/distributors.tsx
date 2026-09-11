import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";
import { type CMSContent } from "@/lib/cms-db";
import { getCmsContentFn } from "@/lib/cms-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { CheckCircle2, UserCheck, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/distributors")({
  head: () => ({
    meta: [
      { title: "Be a Distributor — D+ Milky Man" },
      {
        name: "description",
        content:
          "Join India's fastest growing fresh dairy distribution network today.",
      },
    ],
  }),
  component: DistributorsPage,
});

function DistributorsPage() {
  const { data: content } = useQuery<CMSContent>({
    queryKey: ["cmsContent"],
    queryFn: () => getCmsContentFn(),
  });

  const [form, setForm] = useState({
    name: "",
    shopName: "",
    phone: "",
    email: "",
    location: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.location) {
      toast.error("Please fill in name, phone, and location!");
      return;
    }
    setLoading(true);

    // Save to localStorage for Admin view
    const savedAppsRaw = localStorage.getItem("mm_distributor_applications");
    const apps = savedAppsRaw ? JSON.parse(savedAppsRaw) : [];
    const newApp = {
      id: `dist_${Date.now()}`,
      name: form.name,
      shopName: form.shopName,
      phone: form.phone,
      email: form.email,
      location: form.location,
      submittedAt: new Date().toISOString().split("T")[0],
    };
    localStorage.setItem("mm_distributor_applications", JSON.stringify([newApp, ...apps]));

    setTimeout(() => {
      toast.success("Distributor application submitted successfully!");
      setForm({ name: "", shopName: "", phone: "", email: "", location: "" });
      setLoading(false);
    }, 800);
  };


  const d = content?.distributors;

  return (
    <div className="relative min-h-screen overflow-hidden bg-white flex flex-col justify-between">
      {/* Green curved background panel - Background Only */}
      <div
        className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-hero lg:block pointer-events-none z-0 opacity-15"
        style={{
          clipPath: "ellipse(85% 110% at 20% 50%)",
        }}
      />
      <div className="absolute inset-y-0 left-0 w-full bg-gradient-hero lg:hidden opacity-10 pointer-events-none z-0" />

      <div className="relative z-10 flex-1 flex flex-col justify-between">
        <PublicHeader />

        {/* Hero */}
        <section className="py-16 px-6 lg:px-10 text-center">
          <div className="max-w-4xl mx-auto space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-primary">
              {d?.title ?? "Be a Distributor"}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {d?.description ??
                "Partner with India's fastest-growing fresh dairy delivery service."}
            </p>
          </div>
        </section>

        {/* Body content */}
        <section className="px-6 lg:px-10 max-w-6xl mx-auto mb-24 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Benefits */}
          <div className="space-y-8">
            <h2 className="font-display text-2xl font-bold text-primary">
              Why Distribute For Us?
            </h2>
            <ul className="space-y-4">
              {d?.benefits?.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <div className="h-6 w-6 mt-0.5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span className="text-muted-foreground text-base leading-relaxed">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <div
              className="bg-secondary/30 rounded-3xl p-6 border border-border/80 flex items-start gap-4 card-3d-reveal card-3d-interactive"
              style={{ animationDelay: "150ms" }}
            >
              <UserCheck className="h-6 w-6 text-primary mt-1 shrink-0" />
              <div>
                <h4 className="font-bold text-primary mb-1">
                  Simple Eligibility
                </h4>
                <p className="text-muted-foreground text-sm">
                  Requires active retail location or warehouse capability and
                  morning cold storage availability.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div
            className="bg-white border border-border shadow-elevated rounded-3xl p-8 card-3d-reveal card-3d-interactive"
            style={{ animationDelay: "300ms" }}
          >
            <h3 className="font-display text-2xl font-bold text-primary mb-6">
              Partner Registration Form
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase">
                  Contact Person Name *
                </label>
                <Input
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase">
                  Shop/Company Name
                </label>
                <Input
                  placeholder="Enter shop or business name"
                  value={form.shopName}
                  onChange={(e) =>
                    setForm({ ...form, shopName: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase">
                  Phone Number *
                </label>
                <Input
                  type="tel"
                  placeholder="Enter 10-digit number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="Enter email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase">
                  Location/City *
                </label>
                <Input
                  placeholder="e.g. Mumbai, Maharashtra"
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary-glow font-bold text-white rounded-full h-12 mt-4"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Apply Now"}
              </Button>
            </form>
          </div>
        </section>
      </div>

      <PublicFooter />
    </div>
  );
}
