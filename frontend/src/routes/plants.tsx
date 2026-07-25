import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";
import { type CMSContent } from "@/lib/cms-db";
import { getCmsContentFn } from "@/lib/cms-fns";
import { Shield, Sparkles, Activity } from "lucide-react";

export const Route = createFileRoute("/plants")({
  head: () => ({
    meta: [
      { title: "Processing Plants — D+ Milky Man" },
      {
        name: "description",
        content:
          "Explore our state-of-the-art pasteurization and packaging plants.",
      },
    ],
  }),
  component: PlantsPage,
});

function PlantsPage() {
  const { data: content } = useQuery<CMSContent>({
    queryKey: ["cmsContent"],
    queryFn: () => getCmsContentFn(),
  });

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const d = content?.plants;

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
              {d?.title ?? "Processing Plants"}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {d?.description ??
                "How we process and package fresh dairy essentials."}
            </p>
          </div>
        </section>

        {/* Quality Banner with dynamic parallax feel */}
        <section className="bg-primary/5 py-12 px-6 lg:px-10 mb-16">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div
              className="space-y-3 bg-white p-6 rounded-2xl border border-border shadow-soft card-3d-reveal card-3d-interactive"
              style={{ animationDelay: "0ms" }}
            >
              <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg text-primary">100% Sterile</h3>
              <p className="text-muted-foreground text-sm">
                Automated cleaning in place (CIP) processes.
              </p>
            </div>
            <div
              className="space-y-3 bg-white p-6 rounded-2xl border border-border shadow-soft card-3d-reveal card-3d-interactive"
              style={{ animationDelay: "150ms" }}
            >
              <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg text-primary">
                Cold Chain Lock
              </h3>
              <p className="text-muted-foreground text-sm">
                Consistent 4°C temperature from plant to doorstep.
              </p>
            </div>
            <div
              className="space-y-3 bg-white p-6 rounded-2xl border border-border shadow-soft card-3d-reveal card-3d-interactive"
              style={{ animationDelay: "300ms" }}
            >
              <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Activity className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg text-primary">Hourly Testing</h3>
              <p className="text-muted-foreground text-sm">
                Rigorous quality checking on chemical & fat composition.
              </p>
            </div>
          </div>
        </section>

        {/* Facilities list */}
        <section className="px-6 lg:px-10 max-w-6xl mx-auto mb-24 space-y-16">
          {d?.facilities?.map((fac, idx) => (
            <div
              key={fac.name}
              className={`flex flex-col md:flex-row gap-10 items-center ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              <div
                className="w-full md:w-1/2 rounded-3xl overflow-hidden shadow-elevated h-72 sm:h-96 relative bg-secondary/30"
                style={{
                  transform: `translateY(${(scrollY - 200) * 0.03 * (idx % 2 === 0 ? 1 : -1)}px)`,
                }}
              >
                <img
                  src={fac.image}
                  alt={fac.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                <span className="text-xs font-semibold text-primary uppercase tracking-widest bg-primary/10 py-1 px-3 rounded-full">
                  Plant #{idx + 1}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary">
                  {fac.name}
                </h2>
                <div className="space-y-2 text-muted-foreground text-sm sm:text-base">
                  <p>
                    <strong>Location:</strong> {fac.location}
                  </p>
                  <p>
                    <strong>Capacity:</strong> {fac.capacity}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>

      <PublicFooter />
    </div>
  );
}
