import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { _ as Settings, b as Save, g as ShieldAlert } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as adminNav, t as AppShell } from "./navigation-QXHTbVhg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.settings-2ZLkgcgH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminSettings() {
	const [storeName, setStoreName] = (0, import_react.useState)("D+ Milky Man");
	const [contactEmail, setContactEmail] = (0, import_react.useState)("admin@milkyman.in");
	const [threshold, setThreshold] = (0, import_react.useState)("1000");
	const [autoApprove, setAutoApprove] = (0, import_react.useState)(false);
	const [gstRate, setGstRate] = (0, import_react.useState)("5");
	const [deliveryCharge, setDeliveryCharge] = (0, import_react.useState)("150");
	const [freeDeliveryThreshold, setFreeDeliveryThreshold] = (0, import_react.useState)("2000");
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem("mm_settings");
		if (saved) {
			const data = JSON.parse(saved);
			setStoreName(data.storeName ?? "D+ Milky Man");
			setContactEmail(data.contactEmail ?? "admin@milkyman.in");
			setThreshold(data.threshold ?? "1000");
			setAutoApprove(data.autoApprove ?? false);
			setGstRate(data.gstRate ?? "5");
			setDeliveryCharge(data.deliveryCharge ?? "150");
			setFreeDeliveryThreshold(data.freeDeliveryThreshold ?? "2000");
		}
	}, []);
	const handleSave = (e) => {
		e.preventDefault();
		const settings = {
			storeName,
			contactEmail,
			threshold,
			autoApprove,
			gstRate,
			deliveryCharge,
			freeDeliveryThreshold
		};
		localStorage.setItem("mm_settings", JSON.stringify(settings));
		localStorage.setItem("mm_auto_approve", autoApprove.toString());
		toast.success("Settings saved successfully!");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "admin",
		navItems: adminNav,
		title: "Settings",
		breadcrumbs: [{
			label: "Admin",
			to: "/admin/dashboard"
		}, { label: "Settings" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-2xl space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-card p-6 shadow-soft",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold",
						children: "General Settings"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Configure application branding, pricing, support and taxes."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSave,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-sm font-medium",
								children: "Store Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: storeName,
								onChange: (e) => setStoreName(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-sm font-medium",
								children: "Support Contact Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "email",
								value: contactEmail,
								onChange: (e) => setContactEmail(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-sm font-medium",
								children: "Minimum Order Amount (₹)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: threshold,
								onChange: (e) => setThreshold(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-sm font-medium",
								children: "GST Rate (%)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								step: "0.1",
								value: gstRate,
								onChange: (e) => setGstRate(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-sm font-medium",
								children: "Standard Delivery Charge (₹)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: deliveryCharge,
								onChange: (e) => setDeliveryCharge(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-sm font-medium",
								children: "Free Delivery Threshold Amount (₹)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: freeDeliveryThreshold,
								onChange: (e) => setFreeDeliveryThreshold(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between rounded-xl bg-secondary/20 p-4 border border-border mt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold",
									children: "Auto-approve Distributor Registrations"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Automatically approve new companies without verification."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: autoApprove,
								onChange: (e) => setAutoApprove(e.target.checked),
								className: "h-5 w-5 accent-primary cursor-pointer"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-4 flex justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								className: "bg-primary hover:bg-primary/90 text-white gap-2 px-6 rounded-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }), " Save Settings"]
							})
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-border bg-card p-6 shadow-soft",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-5 w-5 text-warning" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-bold text-foreground",
						children: "Security Controls"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Manage administrators and database access rights."
					})] })]
				})
			})]
		})
	});
}
//#endregion
export { AdminSettings as component };
