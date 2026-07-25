import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";
import { Leaf, Award, Heart } from "lucide-react";
import { type CMSContent } from "@/lib/cms-db";
import { getCmsContentFn } from "@/lib/cms-fns";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — D+ Milky Man" },
      {
        name: "description",
        content:
          "Learn about the heritage, purity, and technology behind D+ Milky Man.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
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

  const d = content?.about;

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

        {/* Hero Section with Parallax */}
        <section className="relative py-20 px-6 lg:px-10 text-center overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#00a859_1px,transparent_1px)] [background-size:16px_16px]"
            style={{
              transform: `translateY(${scrollY * 0.25}px)`,
            }}
          />
          <div className="relative z-10 max-w-4xl mx-auto space-y-6">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight">
              {d?.title ?? "About D+ Milky Man"}
            </h1>
            <p className="text-xl sm:text-2xl font-semibold text-primary/80">
              {d?.subtitle ?? "Purity & Trust"}
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="relative py-16 px-6 lg:px-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div
            className="rounded-3xl overflow-hidden shadow-elevated bg-secondary/30 h-80 sm:h-96 relative"
            style={{
              transform: `translateY(${scrollY * 0.05}px)`,
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800"
              alt="Dairy Cows Grazing"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-3xl font-bold text-primary">
              {d?.storyTitle ?? "Our Story"}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {d?.storyContent ?? "Loading story content..."}
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-secondary/20 px-6 lg:px-10">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="font-display text-3xl font-bold text-primary">
                Our Core Values
              </h2>
              <p className="text-muted-foreground">
                What guides D+ Milky Man every single morning.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {d?.values?.map((val, idx) => {
                const icons = [Leaf, Award, Heart];
                const IconComponent = icons[idx % icons.length];
                return (
                  <div
                    key={val.title}
                    className="bg-white p-8 rounded-3xl border border-border shadow-soft card-3d-reveal card-3d-interactive"
                    style={{ animationDelay: `${idx * 150}ms` }}
                  >
                    <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-primary mb-3">
                      {val.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <PublicFooter />
    </div>
  );
}
