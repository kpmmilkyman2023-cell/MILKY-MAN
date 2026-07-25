import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { AppShell } from "@/components/app-shell";
import { adminNav } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { type CMSContent } from "@/lib/cms-db";
import { getCmsContentFn, updateCmsContentFn } from "@/lib/cms-fns";
import { Save, RefreshCw } from "lucide-react";

export const Route = createFileRoute("/admin/cms")({
  head: () => ({ meta: [{ title: "CMS Management — D+ Milky Man" }] }),
  component: AdminCMS,
});

type TabType =
  "home" | "about" | "products" | "plants" | "distributors" | "contact";

function AdminCMS() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<TabType>("home");

  const { data: serverData, isLoading } = useQuery<CMSContent>({
    queryKey: ["cmsContent"],
    queryFn: () => getCmsContentFn(),
  });

  const [formData, setFormData] = useState<CMSContent | null>(null);

  useEffect(() => {
    if (serverData) {
      setFormData(JSON.parse(JSON.stringify(serverData)));
    }
  }, [serverData]);

  const updateMutation = useMutation({
    mutationFn: (updated: CMSContent) => updateCmsContentFn({ data: updated }),
    onSuccess: (data) => {
      if (data.success) {
        toast.success("CMS content saved successfully!");
        queryClient.invalidateQueries({ queryKey: ["cmsContent"] });
      } else {
        toast.error(
          "Failed to save content: " + (data.error ?? "Unknown error"),
        );
      }
    },
    onError: (e) => {
      toast.error("Error connecting to server: " + e.message);
    },
  });

  const handleSave = () => {
    if (formData) {
      updateMutation.mutate(formData);
    }
  };

  const handleFieldChange = (
    section: keyof CMSContent,
    field: string,
    value: string,
  ) => {
    if (!formData) return;
    const next = { ...formData };

    // Safety check for basic field assignment vs list field assignments
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (typeof (next[section] as any)[field] === "string") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (next[section] as any)[field] = value;
    }
    setFormData(next);
  };

  const handleValueItemChange = (
    index: number,
    field: string,
    value: string,
  ) => {
    if (!formData) return;
    const next = { ...formData };
    if (next.about && next.about.values && next.about.values[index]) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (next.about.values[index] as any)[field] = value;
    }
    setFormData(next);
  };

  const handleFacilityChange = (
    index: number,
    field: string,
    value: string,
  ) => {
    if (!formData) return;
    const next = { ...formData };
    if (
      next.plants &&
      next.plants.facilities &&
      next.plants.facilities[index]
    ) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (next.plants.facilities[index] as any)[field] = value;
    }
    setFormData(next);
  };

  const handleDistributorBenefitChange = (index: number, value: string) => {
    if (!formData) return;
    const next = { ...formData };
    if (next.distributors && next.distributors.benefits) {
      next.distributors.benefits[index] = value;
    }
    setFormData(next);
  };

  if (isLoading || !formData) {
    return (
      <AppShell role="admin" navItems={adminNav} title="CMS Management">
        <div className="flex h-64 items-center justify-center">
          <RefreshCw className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      role="admin"
      navItems={adminNav}
      title="CMS Content Management"
      breadcrumbs={[
        { label: "Admin", to: "/admin/dashboard" },
        { label: "CMS Content" },
      ]}
    >
      <div className="flex flex-col gap-6">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-border pb-4">
          {(
            [
              "home",
              "about",
              "products",
              "plants",
              "distributors",
              "contact",
            ] as TabType[]
          ).map((tab) => (
            <Button
              key={tab}
              variant={activeTab === tab ? "default" : "outline"}
              className={`capitalize rounded-full px-6 ${activeTab === tab ? "bg-primary text-white" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "products" ? "Products Page" : tab}
            </Button>
          ))}
          <Button
            className="ml-auto bg-success hover:bg-success/90 text-white rounded-full px-6"
            onClick={handleSave}
            disabled={updateMutation.isPending}
          >
            <Save className="h-4 w-4 mr-2" />
            {updateMutation.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </div>

        {/* CMS Forms */}
        <div className="bg-white border border-border rounded-3xl p-6 shadow-soft space-y-6">
          {activeTab === "home" && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold border-b pb-2">
                Home Page Hero
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Hero Title
                  </label>
                  <Textarea
                    rows={2}
                    value={formData.home.heroTitle}
                    onChange={(e) =>
                      handleFieldChange("home", "heroTitle", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Hero Subtitle
                  </label>
                  <Input
                    value={formData.home.heroSubtitle}
                    onChange={(e) =>
                      handleFieldChange("home", "heroSubtitle", e.target.value)
                    }
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-muted-foreground">
                  Promo Badge
                </label>
                <Input
                  value={formData.home.promoBadge}
                  onChange={(e) =>
                    handleFieldChange("home", "promoBadge", e.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-muted-foreground">
                  Description
                </label>
                <Textarea
                  rows={3}
                  value={formData.home.heroDescription}
                  onChange={(e) =>
                    handleFieldChange("home", "heroDescription", e.target.value)
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Primary CTA Button
                  </label>
                  <Input
                    value={formData.home.buttonTextPrimary}
                    onChange={(e) =>
                      handleFieldChange(
                        "home",
                        "buttonTextPrimary",
                        e.target.value,
                      )
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Secondary CTA Button
                  </label>
                  <Input
                    value={formData.home.buttonTextSecondary}
                    onChange={(e) =>
                      handleFieldChange(
                        "home",
                        "buttonTextSecondary",
                        e.target.value,
                      )
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "about" && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold border-b pb-2">
                  About Headers
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Title
                    </label>
                    <Input
                      value={formData.about.title}
                      onChange={(e) =>
                        handleFieldChange("about", "title", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Subtitle
                    </label>
                    <Input
                      value={formData.about.subtitle}
                      onChange={(e) =>
                        handleFieldChange("about", "subtitle", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Story Title
                  </label>
                  <Input
                    value={formData.about.storyTitle}
                    onChange={(e) =>
                      handleFieldChange("about", "storyTitle", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Story Content
                  </label>
                  <Textarea
                    rows={4}
                    value={formData.about.storyContent}
                    onChange={(e) =>
                      handleFieldChange("about", "storyContent", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold border-b pb-2">
                  Values
                </h3>
                {formData.about.values.map((v, i) => (
                  <div
                    key={i}
                    className="p-4 border border-dashed border-border rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase text-muted-foreground">
                        Value {i + 1} Title
                      </label>
                      <Input
                        value={v.title}
                        onChange={(e) =>
                          handleValueItemChange(i, "title", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase text-muted-foreground">
                        Value {i + 1} Description
                      </label>
                      <Input
                        value={v.description}
                        onChange={(e) =>
                          handleValueItemChange(
                            i,
                            "description",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "products" && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold border-b pb-2">
                Products Catalog Settings
              </h3>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-muted-foreground">
                  Products Page Title
                </label>
                <Input
                  value={formData.productsPage.title}
                  onChange={(e) =>
                    handleFieldChange("productsPage", "title", e.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-muted-foreground">
                  Products Page Description
                </label>
                <Textarea
                  rows={2}
                  value={formData.productsPage.description}
                  onChange={(e) =>
                    handleFieldChange(
                      "productsPage",
                      "description",
                      e.target.value,
                    )
                  }
                />
              </div>
            </div>
          )}

          {activeTab === "plants" && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold border-b pb-2">
                  Plants Section Overview
                </h3>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Title
                  </label>
                  <Input
                    value={formData.plants.title}
                    onChange={(e) =>
                      handleFieldChange("plants", "title", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Description
                  </label>
                  <Textarea
                    rows={2}
                    value={formData.plants.description}
                    onChange={(e) =>
                      handleFieldChange("plants", "description", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold border-b pb-2">
                  Processing Facilities
                </h3>
                {formData.plants.facilities.map((fac, i) => (
                  <div
                    key={i}
                    className="p-4 border border-dashed border-border rounded-2xl space-y-4"
                  >
                    <h4 className="font-bold text-sm text-primary">
                      Facility #{i + 1}
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase text-muted-foreground">
                          Facility Name
                        </label>
                        <Input
                          value={fac.name}
                          onChange={(e) =>
                            handleFacilityChange(i, "name", e.target.value)
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase text-muted-foreground">
                          Location
                        </label>
                        <Input
                          value={fac.location}
                          onChange={(e) =>
                            handleFacilityChange(i, "location", e.target.value)
                          }
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase text-muted-foreground">
                          Production Capacity
                        </label>
                        <Input
                          value={fac.capacity}
                          onChange={(e) =>
                            handleFacilityChange(i, "capacity", e.target.value)
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase text-muted-foreground">
                          Image URL
                        </label>
                        <Input
                          value={fac.image}
                          onChange={(e) =>
                            handleFacilityChange(i, "image", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "distributors" && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold border-b pb-2">
                  Distributors Hub
                </h3>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Page Title
                  </label>
                  <Input
                    value={formData.distributors.title}
                    onChange={(e) =>
                      handleFieldChange("distributors", "title", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Page Description
                  </label>
                  <Textarea
                    rows={2}
                    value={formData.distributors.description}
                    onChange={(e) =>
                      handleFieldChange(
                        "distributors",
                        "description",
                        e.target.value,
                      )
                    }
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold border-b pb-2">
                  Distributor Perks & Benefits
                </h3>
                {formData.distributors.benefits.map((benefit, i) => (
                  <div key={i} className="space-y-2">
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Perk #{i + 1}
                    </label>
                    <Input
                      value={benefit}
                      onChange={(e) =>
                        handleDistributorBenefitChange(i, e.target.value)
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold border-b pb-2">
                Contact Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Title
                  </label>
                  <Input
                    value={formData.contact.title}
                    onChange={(e) =>
                      handleFieldChange("contact", "title", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Phone Helpline
                  </label>
                  <Input
                    value={formData.contact.phone}
                    onChange={(e) =>
                      handleFieldChange("contact", "phone", e.target.value)
                    }
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-muted-foreground">
                  Description
                </label>
                <Textarea
                  rows={2}
                  value={formData.contact.description}
                  onChange={(e) =>
                    handleFieldChange("contact", "description", e.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-muted-foreground">
                  Corporate Address
                </label>
                <Input
                  value={formData.contact.address}
                  onChange={(e) =>
                    handleFieldChange("contact", "address", e.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase text-muted-foreground">
                  Support Email
                </label>
                <Input
                  type="email"
                  value={formData.contact.email}
                  onChange={(e) =>
                    handleFieldChange("contact", "email", e.target.value)
                  }
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
