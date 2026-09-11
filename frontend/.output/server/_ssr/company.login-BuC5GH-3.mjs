import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { F as LogIn } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AuthShell } from "./auth-shell-BdXbVhc7.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as objectType, r as stringType } from "../_libs/zod.mjs";
import { n as useForm, t as u } from "../_libs/@hookform/resolvers+[...].mjs";
import { t as Route } from "./company.login-BC4sT0nO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/company.login-BuC5GH-3.js
var import_jsx_runtime = require_jsx_runtime();
var schema = objectType({
	email: stringType().trim().email("Enter a valid email").max(255),
	password: stringType().min(6, "Password must be at least 6 characters").max(100)
});
function CompanyLoginPage() {
	const navigate = useNavigate();
	const { redirect } = Route.useSearch();
	const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
		resolver: u(schema),
		defaultValues: {
			email: "",
			password: ""
		}
	});
	const onSubmit = async (values) => {
		await new Promise((r) => setTimeout(r, 500));
		const savedCred = localStorage.getItem(`cred_${values.email}`);
		if (savedCred) {
			const cred = JSON.parse(savedCred);
			if (cred.password !== values.password) {
				toast.error("Invalid credentials");
				return;
			}
			const savedCompanies = localStorage.getItem("mm_companies");
			if (savedCompanies) {
				const comp = JSON.parse(savedCompanies).find((c) => c.email === values.email);
				if (comp && comp.status !== "approved") {
					toast.error(`Login denied: Your registration status is currently "${comp.status}".`);
					return;
				}
			} else if (cred.status !== "approved") {
				toast.error(`Login denied: Your registration status is currently "${cred.status}".`);
				return;
			}
			localStorage.setItem("mm_role", "company");
			localStorage.setItem("mm_user", JSON.stringify({
				email: values.email,
				name: cred.name,
				companyId: cred.companyId
			}));
			toast.success(`Welcome back, ${cred.name}!`);
			navigate({ to: redirect || "/company/dashboard" });
			return;
		}
		if (values.password === "company123" || values.email === "demo@milkyman.in") {
			localStorage.setItem("mm_role", "company");
			localStorage.setItem("mm_user", JSON.stringify({
				email: values.email,
				name: "FreshMart Retail",
				companyId: "c1"
			}));
			toast.success("Welcome back (Demo Mode)");
			navigate({ to: redirect || "/company/dashboard" });
		} else toast.error("Invalid credentials. Use password 'company123' for demo.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		title: "Company Sign In",
		subtitle: "Order fresh dairy stock for your store.",
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			"New here?",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/company/register",
				className: "font-semibold text-primary hover:underline",
				children: "Register your company"
			})
		] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleSubmit(onSubmit),
			className: "space-y-5",
			children: [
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
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					className: "h-11 w-full rounded-full text-base font-semibold",
					disabled: isSubmitting,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "mr-2 h-4 w-4" }), isSubmitting ? "Signing in…" : "Sign In"]
				})
			]
		})
	});
}
//#endregion
export { CompanyLoginPage as component };
