import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { b as Save, i as User, j as MapPin, lt as Building, m as Shield } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as companyNav, t as AppShell } from "./navigation-DcEedetc.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as objectType, r as stringType, t as literalType } from "../_libs/zod.mjs";
import { n as useForm } from "../_libs/@hookform/resolvers+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/company.profile-BX-4yQP7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
objectType({
	companyName: stringType().trim().min(2, "Company name is required"),
	ownerName: stringType().trim().min(2, "Owner name is required"),
	location: stringType().trim().min(2, "Location is required"),
	password: stringType().optional().or(literalType(""))
});
function CompanyProfilePage() {
	const [profile, setProfile] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const userRaw = localStorage.getItem("mm_user");
		if (userRaw) {
			const user = JSON.parse(userRaw);
			const credRaw = localStorage.getItem(`cred_${user.email}`);
			const cred = credRaw ? JSON.parse(credRaw) : {};
			setProfile({
				email: user.email,
				companyName: user.name,
				ownerName: cred.owner || "Rajesh Kumar",
				location: cred.location || "Mumbai, MH",
				registeredAt: cred.registeredAt || "2026-06-12",
				status: cred.status || "approved"
			});
		}
	}, []);
	const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm();
	(0, import_react.useEffect)(() => {
		if (profile) {
			setValue("companyName", profile.companyName);
			setValue("ownerName", profile.ownerName);
			setValue("location", profile.location);
		}
	}, [profile, setValue]);
	const onSubmit = async (values) => {
		await new Promise((r) => setTimeout(r, 600));
		const userRaw = localStorage.getItem("mm_user");
		if (userRaw) {
			const user = JSON.parse(userRaw);
			user.name = values.companyName;
			localStorage.setItem("mm_user", JSON.stringify(user));
			const credRaw = localStorage.getItem(`cred_${user.email}`);
			if (credRaw) {
				const cred = JSON.parse(credRaw);
				cred.name = values.companyName;
				cred.owner = values.ownerName;
				cred.location = values.location;
				if (values.password) cred.password = values.password;
				localStorage.setItem(`cred_${user.email}`, JSON.stringify(cred));
			}
		}
		toast.success("Profile updated successfully!");
	};
	if (!profile) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "company",
		navItems: companyNav,
		title: "Company Profile",
		breadcrumbs: [{
			label: "Home",
			to: "/company/dashboard"
		}, { label: "Profile" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-3xl mx-auto grid gap-6 md:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "md:col-span-1 space-y-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-card p-6 shadow-soft text-center space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground font-display text-2xl font-bold",
							children: profile.companyName.charAt(0)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display font-bold text-lg",
							children: profile.companyName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: profile.email
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border/60 pt-4 space-y-3 text-left text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-bold text-muted-foreground uppercase",
								children: "Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success/15 text-success text-xs font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-3.5 w-3.5" }), " Approved"]
								})
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-bold text-muted-foreground uppercase",
								children: "Registered On"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-foreground mt-0.5",
								children: profile.registeredAt
							})] })]
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "md:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-card p-6 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground mb-4",
						children: "Edit Company Information"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit(onSubmit),
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										htmlFor: "companyName",
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building, { className: "h-4 w-4 text-muted-foreground" }), "Company Name"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "companyName",
										...register("companyName")
									}),
									errors.companyName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive",
										children: errors.companyName.message
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										htmlFor: "ownerName",
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-4 w-4 text-muted-foreground" }), "Owner Name"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "ownerName",
										...register("ownerName")
									}),
									errors.ownerName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive",
										children: errors.ownerName.message
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										htmlFor: "location",
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-muted-foreground" }), "Location"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "location",
										...register("location")
									}),
									errors.location && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive",
										children: errors.location.message
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "password",
										children: "Change Password (Leave blank to keep current)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "password",
										type: "password",
										placeholder: "••••••••",
										...register("password")
									}),
									errors.password && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive",
										children: errors.password.message
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "submit",
									disabled: isSubmitting,
									className: "rounded-full bg-primary hover:bg-primary-glow text-white font-semibold w-full sm:w-auto px-6 h-11 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4 mr-2" }), isSubmitting ? "Saving..." : "Save Changes"]
								})
							})
						]
					})]
				})
			})]
		})
	});
}
//#endregion
export { CompanyProfilePage as component };
