import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { I as Lock, P as LogOut, b as Save, dt as Bell, ot as Check } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as CheckboxIndicator, t as Checkbox$1 } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { i as companyNav, t as AppShell } from "./navigation-DcEedetc.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as objectType, r as stringType } from "../_libs/zod.mjs";
import { n as useForm, t as u } from "../_libs/@hookform/resolvers+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/company.settings-14n9rnVQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
var passwordSchema = objectType({
	currentPassword: stringType().min(1, "Current password is required"),
	newPassword: stringType().min(6, "New password must be at least 6 characters"),
	confirmNewPassword: stringType()
}).refine((data) => data.newPassword === data.confirmNewPassword, {
	path: ["confirmNewPassword"],
	message: "Passwords do not match"
});
function CompanySettingsPage() {
	const navigate = useNavigate();
	const [orderUpdates, setOrderUpdates] = (0, import_react.useState)(true);
	const [announcements, setAnnouncements] = (0, import_react.useState)(true);
	const [priceAlerts, setPriceAlerts] = (0, import_react.useState)(false);
	const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: u(passwordSchema) });
	const onPasswordSubmit = async (values) => {
		await new Promise((r) => setTimeout(r, 600));
		const userRaw = localStorage.getItem("mm_user");
		if (userRaw) {
			const user = JSON.parse(userRaw);
			const credRaw = localStorage.getItem(`cred_${user.email}`);
			if (credRaw) {
				const cred = JSON.parse(credRaw);
				if (cred.password !== values.currentPassword) {
					toast.error("Current password incorrect");
					return;
				}
				cred.password = values.newPassword;
				localStorage.setItem(`cred_${user.email}`, JSON.stringify(cred));
				toast.success("Password changed successfully!");
				reset();
			} else toast.error("Error matching user account");
		}
	};
	const handleSavePreferences = () => {
		toast.success("Notification preferences saved!");
	};
	const handleLogout = () => {
		localStorage.removeItem("mm_role");
		localStorage.removeItem("mm_user");
		toast.success("Signed out successfully");
		navigate({ to: "/company/login" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "company",
		navItems: companyNav,
		title: "Settings",
		breadcrumbs: [{
			label: "Home",
			to: "/company/dashboard"
		}, { label: "Settings" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-3xl mx-auto space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-card p-6 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mb-4 border-b border-border/60 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold text-foreground",
							children: "Notification Preferences"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-sm font-semibold",
										children: "Order Status Updates"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Receive real-time alerts when your order progress changes."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: orderUpdates,
									onCheckedChange: (checked) => setOrderUpdates(!!checked)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-sm font-semibold",
										children: "Announcements & Offers"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Get notified about weekend sales, Ghee discounts, and admin broadcasts."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: announcements,
									onCheckedChange: (checked) => setAnnouncements(!!checked)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-sm font-semibold",
										children: "Price Change Alerts"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Get notified immediately when milk or product prices are updated."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: priceAlerts,
									onCheckedChange: (checked) => setPriceAlerts(!!checked)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-2 border-t border-border/60 flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: handleSavePreferences,
									className: "rounded-full bg-primary hover:bg-primary-glow text-white text-xs h-10 cursor-pointer",
									children: "Save Preferences"
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-card p-6 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mb-4 border-b border-border/60 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold text-foreground",
							children: "Security & Password"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit(onPasswordSubmit),
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "currentPassword",
										children: "Current Password"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "currentPassword",
										type: "password",
										placeholder: "••••••••",
										...register("currentPassword")
									}),
									errors.currentPassword && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive",
										children: errors.currentPassword.message
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "newPassword",
										children: "New Password"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "newPassword",
										type: "password",
										placeholder: "••••••••",
										...register("newPassword")
									}),
									errors.newPassword && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive",
										children: errors.newPassword.message
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "confirmNewPassword",
										children: "Confirm New Password"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "confirmNewPassword",
										type: "password",
										placeholder: "••••••••",
										...register("confirmNewPassword")
									}),
									errors.confirmNewPassword && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive",
										children: errors.confirmNewPassword.message
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-2 border-t border-border/60 flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "submit",
									disabled: isSubmitting,
									className: "rounded-full bg-primary hover:bg-primary-glow text-white text-xs h-10 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4 mr-1.5" }), isSubmitting ? "Updating..." : "Update Password"]
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-destructive/20 bg-destructive/5 p-6 shadow-soft flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-semibold text-foreground text-sm",
						children: "Sign out of your session"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Remember to place any pending stock orders before signing out."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: handleLogout,
						variant: "destructive",
						className: "rounded-full font-semibold cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4 mr-1.5" }), "Sign Out"]
					})]
				})
			]
		})
	});
}
//#endregion
export { CompanySettingsPage as component };
