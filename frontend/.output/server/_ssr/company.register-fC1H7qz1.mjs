import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { a as UserPlus } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as companies } from "./mock-data-CcjEcpeo.mjs";
import { t as AuthShell } from "./auth-shell-BdXbVhc7.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as objectType, r as stringType } from "../_libs/zod.mjs";
import { n as useForm, t as u } from "../_libs/@hookform/resolvers+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/company.register-fC1H7qz1.js
var import_jsx_runtime = require_jsx_runtime();
var schema = objectType({
	companyName: stringType().trim().min(2, "Company name is required").max(100),
	ownerName: stringType().trim().min(2, "Owner name is required").max(80),
	location: stringType().trim().min(2, "Location is required").max(120),
	email: stringType().trim().email("Enter a valid email").max(255),
	password: stringType().min(6, "Password must be at least 6 characters").max(100),
	confirmPassword: stringType()
}).refine((v) => v.password === v.confirmPassword, {
	path: ["confirmPassword"],
	message: "Passwords do not match"
});
function CompanyRegisterPage() {
	const navigate = useNavigate();
	const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: u(schema) });
	const onSubmit = async (values) => {
		await new Promise((r) => setTimeout(r, 700));
		const autoApprove = localStorage.getItem("mm_auto_approve") === "true";
		const status = autoApprove ? "approved" : "pending";
		const savedCompanies = localStorage.getItem("mm_companies");
		const list = savedCompanies ? JSON.parse(savedCompanies) : companies;
		const newCompany = {
			id: `c${list.length + 1}`,
			name: values.companyName,
			owner: values.ownerName,
			location: values.location,
			email: values.email,
			status,
			registeredAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
		};
		localStorage.setItem("mm_companies", JSON.stringify([...list, newCompany]));
		localStorage.setItem(`cred_${values.email}`, JSON.stringify({
			email: values.email,
			password: values.password,
			name: values.companyName,
			companyId: newCompany.id,
			status
		}));
		if (autoApprove) toast.success("Registration auto-approved successfully!", { description: "Your account is active. You can now log in." });
		else toast.success("Registration submitted successfully.", { description: "Your account will be activated after admin approval." });
		navigate({ to: "/company/login" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		title: "Register Your Company",
		subtitle: "Join the Milky Man network and start ordering.",
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			"Already registered?",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/company/login",
				className: "font-semibold text-primary hover:underline",
				children: "Sign in"
			})
		] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleSubmit(onSubmit),
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "companyName",
							children: "Company name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "companyName",
							placeholder: "FreshMart Retail",
							...register("companyName")
						}),
						errors.companyName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-destructive",
							children: errors.companyName.message
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "ownerName",
								children: "Owner name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "ownerName",
								placeholder: "Rajesh Kumar",
								...register("ownerName")
							}),
							errors.ownerName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-destructive",
								children: errors.ownerName.message
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "location",
								children: "Location"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "location",
								placeholder: "Mumbai, MH",
								...register("location")
							}),
							errors.location && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-destructive",
								children: errors.location.message
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "email",
							children: "Email address"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "email",
							type: "email",
							placeholder: "you@company.in",
							...register("email")
						}),
						errors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-destructive",
							children: errors.email.message
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "password",
								children: "Password"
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
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "confirmPassword",
								children: "Confirm password"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "confirmPassword",
								type: "password",
								placeholder: "••••••••",
								...register("confirmPassword")
							}),
							errors.confirmPassword && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-destructive",
								children: errors.confirmPassword.message
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					className: "h-11 w-full rounded-full text-base font-semibold",
					disabled: isSubmitting,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "mr-2 h-4 w-4" }), isSubmitting ? "Submitting…" : "Register Company"]
				})
			]
		})
	});
}
//#endregion
export { CompanyRegisterPage as component };
