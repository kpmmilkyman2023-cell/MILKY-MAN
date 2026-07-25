import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { Y as CreditCard, Z as ClipboardList, tt as CircleCheck, y as Search } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as adminNav, t as AppShell } from "./navigation-QXHTbVhg.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { t as api } from "./api-client-B1WpbuI2.mjs";
import { r as StatusBadge } from "./admin.dashboard-IMkFLy3C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.orders-RxOSDfwy.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminOrders() {
	const [list, setList] = (0, import_react.useState)([]);
	const [search, setSearch] = (0, import_react.useState)("");
	const refreshList = async () => {
		const data = await api.getOrders();
		setList(data);
	};
	(0, import_react.useEffect)(() => {
		refreshList();
	}, []);
	const filtered = list.filter((o) => o.number.toLowerCase().includes(search.toLowerCase()) || o.companyName.toLowerCase().includes(search.toLowerCase()));
	const advanceStatus = async (id, currentStatus) => {
		const statuses = [
			"pending",
			"confirmed",
			"packed",
			"out_for_delivery",
			"delivered"
		];
		const currentIndex = statuses.indexOf(currentStatus);
		if (currentIndex < statuses.length - 1) {
			const nextStatus = statuses[currentIndex + 1];
			const orderItem = list.find((o) => o.id === id);
			if (!orderItem) return;
			await api.updateOrderStatus(id, nextStatus, orderItem.payment);
			await refreshList();
			toast.success(`Order status updated to ${nextStatus.replace(/_/g, " ")}`);
		}
	};
	const togglePayment = async (id) => {
		const orderItem = list.find((o) => o.id === id);
		if (!orderItem) return;
		const nextPayment = orderItem.payment === "paid" ? "unpaid" : "paid";
		await api.updateOrderStatus(id, orderItem.status, nextPayment);
		await refreshList();
		toast.success("Payment status toggled successfully");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "admin",
		navItems: adminNav,
		title: "Orders",
		breadcrumbs: [{
			label: "Admin",
			to: "/admin/dashboard"
		}, { label: "Orders" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-w-sm flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Search order number, company...",
						className: "pl-9",
						value: search,
						onChange: (e) => setSearch(e.target.value)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-sm text-muted-foreground",
					children: [
						"Total ",
						filtered.length,
						" orders"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-border bg-card shadow-soft overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Order #" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Company" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Ordered At" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Amount" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Payment" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Order Status" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Actions"
					})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 7,
					className: "h-32 text-center text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center justify-center space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-8 w-8 text-muted-foreground/55" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No orders found." })]
					})
				}) }) : filtered.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-semibold",
						children: o.number
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: o.companyName }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: o.orderedAt }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						className: "font-medium",
						children: ["₹", o.amount.toLocaleString()]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => togglePayment(o.id),
						className: "hover:opacity-80 transition-opacity",
						title: "Click to toggle payment status",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: o.payment === "paid" ? "default" : "secondary",
							className: o.payment === "paid" ? "bg-success text-success-foreground" : "",
							children: o.payment
						})
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: o.status }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2",
							children: [o.status !== "delivered" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								className: "h-8 border-primary/20 hover:bg-primary/10 gap-1",
								onClick: () => advanceStatus(o.id, o.status),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), " Next Status"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-8 hover:bg-muted",
								onClick: () => togglePayment(o.id),
								title: "Toggle Payment",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-4 w-4" })
							})]
						})
					})
				] }, o.id)) })] })
			})]
		})
	});
}
//#endregion
export { AdminOrders as component };
