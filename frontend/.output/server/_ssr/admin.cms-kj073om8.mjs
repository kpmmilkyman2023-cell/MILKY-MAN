import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { b as Save, x as RefreshCw } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { n as updateCmsContentFn, t as getCmsContentFn } from "./cms-fns-DLQGejY1.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as adminNav, t as AppShell } from "./navigation-DcEedetc.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.cms-kj073om8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminCMS() {
	const queryClient = useQueryClient();
	const [activeTab, setActiveTab] = (0, import_react.useState)("home");
	const { data: serverData, isLoading } = useQuery({
		queryKey: ["cmsContent"],
		queryFn: () => getCmsContentFn()
	});
	const [formData, setFormData] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (serverData) setFormData(JSON.parse(JSON.stringify(serverData)));
	}, [serverData]);
	const updateMutation = useMutation({
		mutationFn: (updated) => updateCmsContentFn({ data: updated }),
		onSuccess: (data) => {
			if (data.success) {
				toast.success("CMS content saved successfully!");
				queryClient.invalidateQueries({ queryKey: ["cmsContent"] });
			} else toast.error("Failed to save content: " + (data.error ?? "Unknown error"));
		},
		onError: (e) => {
			toast.error("Error connecting to server: " + e.message);
		}
	});
	const handleSave = () => {
		if (formData) updateMutation.mutate(formData);
	};
	const handleFieldChange = (section, field, value) => {
		if (!formData) return;
		const next = { ...formData };
		if (typeof next[section][field] === "string") next[section][field] = value;
		setFormData(next);
	};
	const handleValueItemChange = (index, field, value) => {
		if (!formData) return;
		const next = { ...formData };
		if (next.about && next.about.values && next.about.values[index]) next.about.values[index][field] = value;
		setFormData(next);
	};
	const handleFacilityChange = (index, field, value) => {
		if (!formData) return;
		const next = { ...formData };
		if (next.plants && next.plants.facilities && next.plants.facilities[index]) next.plants.facilities[index][field] = value;
		setFormData(next);
	};
	const handleDistributorBenefitChange = (index, value) => {
		if (!formData) return;
		const next = { ...formData };
		if (next.distributors && next.distributors.benefits) next.distributors.benefits[index] = value;
		setFormData(next);
	};
	if (isLoading || !formData) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "admin",
		navItems: adminNav,
		title: "CMS Management",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex h-64 items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-8 w-8 animate-spin text-primary" })
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "admin",
		navItems: adminNav,
		title: "CMS Content Management",
		breadcrumbs: [{
			label: "Admin",
			to: "/admin/dashboard"
		}, { label: "CMS Content" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2 border-b border-border pb-4",
				children: [[
					"home",
					"about",
					"products",
					"plants",
					"distributors",
					"contact"
				].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: activeTab === tab ? "default" : "outline",
					className: `capitalize rounded-full px-6 ${activeTab === tab ? "bg-primary text-white" : ""}`,
					onClick: () => setActiveTab(tab),
					children: tab === "products" ? "Products Page" : tab
				}, tab)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "ml-auto bg-success hover:bg-success/90 text-white rounded-full px-6",
					onClick: handleSave,
					disabled: updateMutation.isPending,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4 mr-2" }), updateMutation.isPending ? "Saving..." : "Save Changes"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border border-border rounded-3xl p-6 shadow-soft space-y-6",
				children: [
					activeTab === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold border-b pb-2",
								children: "Home Page Hero"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: "Hero Title"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										rows: 2,
										value: formData.home.heroTitle,
										onChange: (e) => handleFieldChange("home", "heroTitle", e.target.value)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: "Hero Subtitle"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: formData.home.heroSubtitle,
										onChange: (e) => handleFieldChange("home", "heroSubtitle", e.target.value)
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold uppercase text-muted-foreground",
									children: "Promo Badge"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: formData.home.promoBadge,
									onChange: (e) => handleFieldChange("home", "promoBadge", e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold uppercase text-muted-foreground",
									children: "Description"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 3,
									value: formData.home.heroDescription,
									onChange: (e) => handleFieldChange("home", "heroDescription", e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: "Primary CTA Button"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: formData.home.buttonTextPrimary,
										onChange: (e) => handleFieldChange("home", "buttonTextPrimary", e.target.value)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: "Secondary CTA Button"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: formData.home.buttonTextSecondary,
										onChange: (e) => handleFieldChange("home", "buttonTextSecondary", e.target.value)
									})]
								})]
							})
						]
					}),
					activeTab === "about" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-bold border-b pb-2",
									children: "About Headers"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold uppercase text-muted-foreground",
											children: "Title"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: formData.about.title,
											onChange: (e) => handleFieldChange("about", "title", e.target.value)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold uppercase text-muted-foreground",
											children: "Subtitle"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: formData.about.subtitle,
											onChange: (e) => handleFieldChange("about", "subtitle", e.target.value)
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: "Story Title"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: formData.about.storyTitle,
										onChange: (e) => handleFieldChange("about", "storyTitle", e.target.value)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: "Story Content"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										rows: 4,
										value: formData.about.storyContent,
										onChange: (e) => handleFieldChange("about", "storyContent", e.target.value)
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold border-b pb-2",
								children: "Values"
							}), formData.about.values.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 border border-dashed border-border rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: [
											"Value ",
											i + 1,
											" Title"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: v.title,
										onChange: (e) => handleValueItemChange(i, "title", e.target.value)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: [
											"Value ",
											i + 1,
											" Description"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: v.description,
										onChange: (e) => handleValueItemChange(i, "description", e.target.value)
									})]
								})]
							}, i))]
						})]
					}),
					activeTab === "products" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold border-b pb-2",
								children: "Products Catalog Settings"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold uppercase text-muted-foreground",
									children: "Products Page Title"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: formData.productsPage.title,
									onChange: (e) => handleFieldChange("productsPage", "title", e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold uppercase text-muted-foreground",
									children: "Products Page Description"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 2,
									value: formData.productsPage.description,
									onChange: (e) => handleFieldChange("productsPage", "description", e.target.value)
								})]
							})
						]
					}),
					activeTab === "plants" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-bold border-b pb-2",
									children: "Plants Section Overview"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: "Title"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: formData.plants.title,
										onChange: (e) => handleFieldChange("plants", "title", e.target.value)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: "Description"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										rows: 2,
										value: formData.plants.description,
										onChange: (e) => handleFieldChange("plants", "description", e.target.value)
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold border-b pb-2",
								children: "Processing Facilities"
							}), formData.plants.facilities.map((fac, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 border border-dashed border-border rounded-2xl space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "font-bold text-sm text-primary",
										children: ["Facility #", i + 1]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-xs font-semibold uppercase text-muted-foreground",
												children: "Facility Name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: fac.name,
												onChange: (e) => handleFacilityChange(i, "name", e.target.value)
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-xs font-semibold uppercase text-muted-foreground",
												children: "Location"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: fac.location,
												onChange: (e) => handleFacilityChange(i, "location", e.target.value)
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-xs font-semibold uppercase text-muted-foreground",
												children: "Production Capacity"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: fac.capacity,
												onChange: (e) => handleFacilityChange(i, "capacity", e.target.value)
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-xs font-semibold uppercase text-muted-foreground",
												children: "Image URL"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: fac.image,
												onChange: (e) => handleFacilityChange(i, "image", e.target.value)
											})]
										})]
									})
								]
							}, i))]
						})]
					}),
					activeTab === "distributors" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-bold border-b pb-2",
									children: "Distributors Hub"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: "Page Title"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: formData.distributors.title,
										onChange: (e) => handleFieldChange("distributors", "title", e.target.value)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: "Page Description"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										rows: 2,
										value: formData.distributors.description,
										onChange: (e) => handleFieldChange("distributors", "description", e.target.value)
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold border-b pb-2",
								children: "Distributor Perks & Benefits"
							}), formData.distributors.benefits.map((benefit, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-xs font-semibold uppercase text-muted-foreground",
									children: ["Perk #", i + 1]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: benefit,
									onChange: (e) => handleDistributorBenefitChange(i, e.target.value)
								})]
							}, i))]
						})]
					}),
					activeTab === "contact" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold border-b pb-2",
								children: "Contact Details"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: "Title"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: formData.contact.title,
										onChange: (e) => handleFieldChange("contact", "title", e.target.value)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold uppercase text-muted-foreground",
										children: "Phone Helpline"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: formData.contact.phone,
										onChange: (e) => handleFieldChange("contact", "phone", e.target.value)
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold uppercase text-muted-foreground",
									children: "Description"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 2,
									value: formData.contact.description,
									onChange: (e) => handleFieldChange("contact", "description", e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold uppercase text-muted-foreground",
									children: "Corporate Address"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: formData.contact.address,
									onChange: (e) => handleFieldChange("contact", "address", e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-semibold uppercase text-muted-foreground",
									children: "Support Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "email",
									value: formData.contact.email,
									onChange: (e) => handleFieldChange("contact", "email", e.target.value)
								})]
							})
						]
					})
				]
			})]
		})
	});
}
//#endregion
export { AdminCMS as component };
