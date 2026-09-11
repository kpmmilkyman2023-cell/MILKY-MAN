import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { M as Mail, T as Phone, j as MapPin, v as Send } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { t as getCmsContentFn } from "./cms-fns-DLQGejY1.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as PublicHeader, t as PublicFooter } from "./public-footer-DV-vvV_G.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-DLY3s7PS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	const { data: content } = useQuery({
		queryKey: ["cmsContent"],
		queryFn: () => getCmsContentFn()
	});
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		email: "",
		message: ""
	});
	const [loading, setLoading] = (0, import_react.useState)(false);
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!form.name || !form.email || !form.message) {
			toast.error("Please fill in all fields!");
			return;
		}
		setLoading(true);
		const savedMessagesRaw = localStorage.getItem("mm_contact_messages");
		const messages = savedMessagesRaw ? JSON.parse(savedMessagesRaw) : [];
		const newSubmission = {
			id: `msg_${Date.now()}`,
			name: form.name,
			email: form.email,
			message: form.message,
			submittedAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
		};
		localStorage.setItem("mm_contact_messages", JSON.stringify([newSubmission, ...messages]));
		setTimeout(() => {
			toast.success("Message sent successfully!");
			setForm({
				name: "",
				email: "",
				message: ""
			});
			setLoading(false);
		}, 800);
	};
	const d = content?.contact;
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
								children: d?.title ?? "Connect With Us"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground text-lg max-w-2xl mx-auto",
								children: d?.description ?? "We'd love to hear from you."
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "px-6 lg:px-10 max-w-6xl mx-auto mb-24 grid grid-cols-1 md:grid-cols-2 gap-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-bold text-primary",
								children: "Contact Information"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-4 bg-secondary/20 p-5 rounded-2xl border border-border/50 card-3d-reveal card-3d-interactive",
										style: { animationDelay: "100ms" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-6 w-6" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-bold text-primary mb-1",
											children: "Corporate Address"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground text-sm leading-relaxed",
											children: d?.address
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-4 bg-secondary/20 p-5 rounded-2xl border border-border/50 card-3d-reveal card-3d-interactive",
										style: { animationDelay: "200ms" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-6 w-6" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-bold text-primary mb-1",
											children: "Call Support"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground text-sm leading-relaxed",
											children: d?.phone
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-4 bg-secondary/20 p-5 rounded-2xl border border-border/50 card-3d-reveal card-3d-interactive",
										style: { animationDelay: "300ms" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-6 w-6" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-bold text-primary mb-1",
											children: "Email Helpline"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground text-sm leading-relaxed",
											children: d?.email
										})] })]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white border border-border shadow-elevated rounded-3xl p-8 card-3d-reveal card-3d-interactive",
							style: { animationDelay: "400ms" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl font-bold text-primary mb-6",
								children: "Send A Message"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSubmit,
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-muted-foreground uppercase",
											children: "Your Name"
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
											children: "Email Address"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "email",
											placeholder: "Enter your email",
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
											children: "Message"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											rows: 4,
											placeholder: "How can we help you?",
											value: form.message,
											onChange: (e) => setForm({
												...form,
												message: e.target.value
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "submit",
										className: "w-full bg-primary hover:bg-primary-glow font-bold text-white rounded-full h-12 mt-4",
										disabled: loading,
										children: [loading ? "Sending..." : "Send Message", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "ml-2 h-4 w-4" })]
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
export { ContactPage as component };
