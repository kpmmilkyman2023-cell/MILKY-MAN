import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ShoppingCart, ArrowRight, Leaf, Shield, Award } from "lucide-react";
import heroMascot from "@/assets/milky-man-hero.png";
import productsImg from "@/assets/dairy-products.png";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { type CMSContent } from "@/lib/cms-db";
import { getCmsContentFn } from "@/lib/cms-fns";
import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "D+ Milky Man — Fresh Dairy Delivered Every Morning" },
      {
        name: "description",
        content:
          "Premium milk, ghee, paneer & dairy essentials delivered fresh to your doorstep. Order from D+ Milky Man today.",
      },
      { property: "og:title", content: "D+ Milky Man — Fresh Dairy Delivered" },
      {
        property: "og:description",
        content:
          "Premium milk, ghee, paneer & dairy essentials delivered fresh every morning.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  const { data: content } = useQuery<CMSContent>({
    queryKey: ["cmsContent"],
    queryFn: () => getCmsContentFn(),
  });

  const [scrollY, setScrollY] = useState(0);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoFinished, setVideoFinished] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const d = content?.home;

  return (
    <div className="relative min-h-screen overflow-hidden bg-white flex flex-col justify-between">
      <div className="relative z-10 flex-1 flex flex-col">
        <PublicHeader />

        {/* Hero content */}
        <main className="w-full h-[calc(100vh-76px)] relative overflow-hidden bg-black flex items-center justify-center">
          <video
            src="/hero_video.mp4"
            className="w-full h-full object-cover"
            autoPlay
            muted
            playsInline
            onTimeUpdate={(e) => {
              const video = e.currentTarget;
              if (video.duration) {
                const progress = (video.currentTime / video.duration) * 100;
                setVideoProgress(progress);
                if (progress >= 99.5) {
                  setVideoFinished(true);
                }
              }
            }}
            onEnded={() => {
              setVideoFinished(true);
              setVideoProgress(100);
            }}
          />

          {/* Progress bar indicator */}
          {!videoFinished && (
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/10 z-20">
              <div
                className="h-full bg-primary transition-all duration-100 ease-out"
                style={{ width: `${videoProgress}%` }}
              />
              <div className="absolute right-4 bottom-4 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-2 py-1 rounded">
                Loading Experience: {Math.round(videoProgress)}%
              </div>
            </div>
          )}

          {/* Hero Overlay Content */}
          {videoFinished && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-white z-20 px-20 text-center animate-fade-in duration-750">
              <div className="max-w-3xl space-y-6">
                {d?.promoBadge && (
                  <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider animate-bounce">
                    {d.promoBadge}
                  </span>
                )}
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white whitespace-pre-line drop-shadow-md">
                  {d?.heroTitle || "Milky Man Touch"}
                </h1>
                <p className="text-xl md:text-2xl text-primary font-semibold drop-shadow-sm">
                  {d?.heroSubtitle}
                </p>
                <p className="text-base md:text-lg text-gray-200 max-w-xl mx-auto leading-relaxed drop-shadow-sm">
                  {d?.heroDescription}
                </p>
                <div className="flex flex-wrap justify-center gap-4 pt-4">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-6 rounded-full shadow-lg transition-transform hover:scale-105">
                    <Link to="/products">
                      {d?.buttonTextPrimary || "Get Started"}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/35 font-semibold px-8 py-6 rounded-full backdrop-blur-md transition-transform hover:scale-105">
                    <Link to="/distributors">
                      {d?.buttonTextSecondary || "Order Now"}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Why Choose Us Section */}
        <section className="relative z-20 bg-secondary/30 py-20 px-6 lg:px-10 border-y border-border/50">
          <div className="mx-auto max-w-7xl">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                The D+ Quality Guarantee
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
                Why Stores Trust D+ Milky Man
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                We combine dairy purity, express early morning logistics, and transparent technology to power your store's dairy supplies.
              </p>
            </div>
            
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 [perspective:1000px]">
              {/* Feature 1 */}
              <div className="bg-card border border-border p-8 rounded-3xl shadow-soft card-3d-interactive group">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Leaf className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold mb-2">100% Organic Sourcing</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Directly sourced from verified pasture-raised cattle with zero adulteration, synthetic hormones, or chemical preservatives.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-card border border-border p-8 rounded-3xl shadow-soft card-3d-interactive group">
                <div className="h-12 w-12 rounded-2xl bg-success/10 text-success flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold mb-2">Hygienically Processed</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Processed in our state-of-the-art pasteurization facilities under strict temperature controls, untouched by human hands.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-card border border-border p-8 rounded-3xl shadow-soft card-3d-interactive group sm:col-span-2 lg:col-span-1">
                <div className="h-12 w-12 rounded-2xl bg-warning/15 text-warning flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold mb-2">Express Early Delivery</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our dedicated cold-chain logistics network ensures fresh milk and dairy stock reaches your doorstep by 7:00 AM daily.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Product showcase card with parallax effect */}
        <section className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-10 w-full">
          <div
            className="ml-auto max-w-2xl rounded-3xl bg-white p-6 shadow-elevated ring-1 ring-border transition-transform duration-200 ease-out"
            style={{
              transform: `translateY(${Math.max(-50, Math.min(50, -scrollY * 0.05))}px)`,
            }}
          >
            <img
              src={productsImg}
              alt="D+ dairy product range: milk, ghee, paneer and curd"
              width={1200}
              height={912}
              loading="lazy"
              className="mx-auto w-full max-w-xl object-contain"
            />
          </div>
        </section>
      </div>

      <PublicFooter />
    </div>
  );
}
