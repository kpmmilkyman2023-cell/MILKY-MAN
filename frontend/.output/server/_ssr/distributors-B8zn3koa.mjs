import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { it as CircleCheck, o as UserCheck } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { t as getCmsContentFn } from "./cms-fns-DLQGejY1.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as PublicHeader, t as PublicFooter } from "./public-footer-DV-vvV_G.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/distributors-B8zn3koa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DistributorsPage() {
	const { data: content } = useQuery({
		queryKey: ["cmsContent"],
		queryFn: () => getCmsContentFn()
	});
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		shopName: "",
		phone: "",
		email: "",
		location: ""
	});
	const [loading, setLoading] = (0, import_react.useState)(false);
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!form.name || !form.phone || !form.location) {
			toast.error("Please fill in name, phone, and location!");
			return;
		}
		setLoading(true);
		const savedAppsRaw = localStorage.getItem("mm_distributor_applications");
		const apps = savedAppsRaw ? JSON.parse(savedAppsRaw) : [];
		const newApp = {
			id: `dist_${Date.now()}`,
			name: form.name,
			shopName: form.shopName,
			phone: form.phone,
			email: form.email,
			location: form.location,
			submittedAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
		};
		localStorage.setItem("mm_distributor_applications", JSON.stringify([newApp, ...apps]));
		setTimeout(() => {
			toast.success("Distributor application submitted successfully!");
			setForm({
				name: "",
				shopName: "",
				phone: "",
				email: "",
				location: ""
			});
			setLoading(false);
		}, 800);
	};
	const d = content?.distributors;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden bg-white flex flex-col justify-between",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-hero lg:block pointer-events-none z-0 opacity-15",
				style: { clipPath: "ellipse(85% 110% at 20% 50%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-y-0 left-0 w-full bg-gradient-hero lg:hidden opacity-10 pointer-events-none z-0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex-1 flex flex-col justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicHeader, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 px-6 lg:px-10 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-4xl mx-auto space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl sm:text-5xl font-extrabold text-primary",
								children: d?.title ?? "Be a Distributor"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground text-lg max-w-2xl mx-auto",
								children: d?.description ?? "Partner with India's fastest-growing fresh dairy delivery service."
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "px-6 lg:px-10 max-w-6xl mx-auto mb-24 grid grid-cols-1 md:grid-cols-2 gap-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-bold text-primary",
									children: "Why Distribute For Us?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-4",
									children: d?.benefits?.map((benefit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-6 w-6 mt-0.5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground text-base leading-relaxed",
											children: benefit
										})]
									}, benefit))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-secondary/30 rounded-3xl p-6 border border-border/80 flex items-start gap-4 card-3d-reveal card-3d-interactive",
									style: { animationDelay: "150ms" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-6 w-6 text-primary mt-1 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-bold text-primary mb-1",
										children: "Simple Eligibility"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-sm",
										children: "Requires active retail location or warehouse capability and morning cold storage availability."
									})] })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border border-border shadow-elevated rounded-3xl p-8 card-3d-reveal card-3d-interactive",
							style: { animationDelay: "300ms" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl font-bold text-primary mb-6",
								children: "Partner Registration Form"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSubmit,
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-muted-foreground uppercase",
											children: "Contact Person Name *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											placeholder: "Enter full name",
											value: form.name,
											onChange: (e) => setForm({
												...form,
												name: e.target.value
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-muted-foreground uppercase",
											children: "Shop/Company Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											placeholder: "Enter shop or business name",
											value: form.shopName,
											onChange: (e) => setForm({
												...form,
												shopName: e.target.value
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-muted-foreground uppercase",
											children: "Phone Number *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "tel",
											placeholder: "Enter 10-digit number",
											value: form.phone,
											onChange: (e) => setForm({
												...form,
												phone: e.target.value
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-muted-foreground uppercase",
											children: "Email Address"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "email",
											placeholder: "Enter email",
											value: form.email,
											onChange: (e) => setForm({
												...form,
												email: e.target.value
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-muted-foreground uppercase",
											children: "Location/City *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											placeholder: "e.g. Mumbai, Maharashtra",
											value: form.location,
											onChange: (e) => setForm({
												...form,
												location: e.target.value
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										className: "w-full bg-primary hover:bg-primary-glow font-bold text-white rounded-full h-12 mt-4",
										disabled: loading,
										children: loading ? "Submitting..." : "Apply Now"
									})
								]
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicFooter, {})
		]
	});
}
//#endregion
export { DistributorsPage as component };
