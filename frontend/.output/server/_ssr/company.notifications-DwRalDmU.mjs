import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { M as MailOpen, ct as Bell, j as Mail, l as Trash2, rt as Check } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as companyNav, t as AppShell } from "./navigation-QXHTbVhg.mjs";
import { r as initialNotifications } from "./mock-data-CcjEcpeo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/company.notifications-DwRalDmU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CompanyNotificationsPage() {
	const [notifications, setNotifications] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem("mm_notifications");
		if (saved) setNotifications(JSON.parse(saved));
		else {
			setNotifications(initialNotifications);
			localStorage.setItem("mm_notifications", JSON.stringify(initialNotifications));
		}
	}, []);
	const saveNotifications = (newNotifs) => {
		setNotifications(newNotifs);
		localStorage.setItem("mm_notifications", JSON.stringify(newNotifs));
	};
	const handleMarkAsRead = (id) => {
		const updated = notifications.map((n) => n.id === id ? {
			...n,
			read: true
		} : n);
		saveNotifications(updated);
		toast.success("Notification marked as read");
	};
	const handleMarkAllRead = () => {
		const updated = notifications.map((n) => ({
			...n,
			read: true
		}));
		saveNotifications(updated);
		toast.success("All notifications marked as read");
	};
	const handleDelete = (id) => {
		const updated = notifications.filter((n) => n.id !== id);
		saveNotifications(updated);
		toast.success("Notification deleted");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "company",
		navItems: companyNav,
		title: "Notifications",
		breadcrumbs: [{
			label: "Home",
			to: "/company/dashboard"
		}, { label: "Notifications" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-3xl mx-auto space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-sm font-semibold text-muted-foreground",
					children: [notifications.filter((n) => !n.read).length, " unread notifications"]
				}), notifications.some((n) => !n.read) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					onClick: handleMarkAllRead,
					className: "rounded-full text-xs hover:bg-secondary cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 mr-1.5" }), "Mark all as read"]
				})]
			}), notifications.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center rounded-3xl border border-dashed border-border p-12 bg-card shadow-soft",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-10 w-10 mx-auto text-muted-foreground mb-3" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-semibold text-lg",
						children: "All caught up!"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-1",
						children: "You have no notifications at this time."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: notifications.map((notif) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("flex items-start justify-between rounded-2xl border p-5 shadow-soft transition-all duration-200", notif.read ? "bg-card border-border/60 opacity-75" : "bg-gradient-mint border-primary/20 hover:border-primary/45"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", notif.read ? "bg-secondary text-muted-foreground" : "bg-primary/10 text-primary"),
							children: notif.read ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailOpen, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: cn("font-semibold text-sm", notif.read ? "text-muted-foreground" : "text-foreground font-bold"),
								children: notif.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-1",
								children: notif.message
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-semibold text-muted-foreground/60 block mt-2",
								children: notif.createdAt
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [!notif.read && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							className: "rounded-full hover:bg-primary/10 hover:text-primary h-8 w-8 cursor-pointer",
							onClick: () => handleMarkAsRead(notif.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							className: "rounded-full hover:bg-destructive/10 hover:text-destructive h-8 w-8 cursor-pointer",
							onClick: () => handleDelete(notif.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
						})]
					})]
				}, notif.id))
			})]
		})
	});
}
//#endregion
export { CompanyNotificationsPage as component };
