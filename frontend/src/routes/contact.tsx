import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";
import { type CMSContent } from "@/lib/cms-db";
import { getCmsContentFn } from "@/lib/cms-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — D+ Milky Man" },
      {
        name: "description",
        content:
          "Get in touch with customer care or support teams at D+ Milky Man.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { data: content } = useQuery<CMSContent>({
    queryKey: ["cmsContent"],
    queryFn: () => getCmsContentFn(),
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields!");
      return;
    }
    setLoading(true);

    // Save to localStorage for Admin view
    const savedMessagesRaw = localStorage.getItem("mm_contact_messages");
    const messages = savedMessagesRaw ? JSON.parse(savedMessagesRaw) : [];
    const newSubmission = {
      id: `msg_${Date.now()}`,
      name: form.name,
      email: form.email,
      message: form.message,
      submittedAt: new Date().toISOString().split("T")[0],
    };
    localStorage.setItem("mm_contact_messages", JSON.stringify([newSubmission, ...messages]));

    setTimeout(() => {
      toast.success("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
      setLoading(false);
    }, 800);
  };


  const d = content?.contact;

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
              {d?.title ?? "Connect With Us"}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {d?.description ?? "We'd love to hear from you."}
            </p>
          </div>
        </section>

        {/* Form + details */}
        <section className="px-6 lg:px-10 max-w-6xl mx-auto mb-24 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Details */}
          <div className="space-y-8">
            <h2 className="font-display text-2xl font-bold text-primary">
              Contact Information
            </h2>
            <div className="space-y-6">
              <div
                className="flex items-start gap-4 bg-secondary/20 p-5 rounded-2xl border border-border/50 card-3d-reveal card-3d-interactive"
                style={{ animationDelay: "100ms" }}
              >
                <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">
                    Corporate Address
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {d?.address}
                  </p>
                </div>
              </div>

              <div
                className="flex items-start gap-4 bg-secondary/20 p-5 rounded-2xl border border-border/50 card-3d-reveal card-3d-interactive"
                style={{ animationDelay: "200ms" }}
              >
                <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Call Support</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {d?.phone}
                  </p>
                </div>
              </div>

              <div
                className="flex items-start gap-4 bg-secondary/20 p-5 rounded-2xl border border-border/50 card-3d-reveal card-3d-interactive"
                style={{ animationDelay: "300ms" }}
              >
                <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">
                    Email Helpline
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {d?.email}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div
            className="bg-white border border-border shadow-elevated rounded-3xl p-8 card-3d-reveal card-3d-interactive"
            style={{ animationDelay: "400ms" }}
          >
            <h3 className="font-display text-2xl font-bold text-primary mb-6">
              Send A Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase">
                  Your Name
                </label>
                <Input
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase">
                  Message
                </label>
                <Textarea
                  rows={4}
                  placeholder="How can we help you?"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary-glow font-bold text-white rounded-full h-12 mt-4"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </section>
      </div>

      <PublicFooter />
    </div>
  );
}
