import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { ot as Check, t as X, ut as Building2, y as Search } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as adminNav, t as AppShell } from "./navigation-DcEedetc.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { t as CompanyStatusBadge } from "./admin.dashboard-BBCwAp2a.mjs";
import { n as companies } from "./mock-data-CcjEcpeo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.companies-C3exqmza.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminCompanies() {
	const [list, setList] = (0, import_react.useState)([]);
	const [search, setSearch] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem("mm_companies");
		if (saved) setList(JSON.parse(saved));
		else {
			setList(companies);
			localStorage.setItem("mm_companies", JSON.stringify(companies));
		}
	}, []);
	const handleStatusChange = (id, newStatus) => {
		const updated = list.map((c) => c.id === id ? {
			...c,
			status: newStatus
		} : c);
		setList(updated);
		localStorage.setItem("mm_companies", JSON.stringify(updated));
		toast.success(`Company status updated to ${newStatus}`);
	};
	const handleDelete = (id, name) => {
		if (window.confirm(`Are you sure you want to delete company "${name}"?`)) {
			const updated = list.filter((c) => c.id !== id);
			setList(updated);
			localStorage.setItem("mm_companies", JSON.stringify(updated));
			toast.success(`Company "${name}" deleted successfully`);
		}
	};
	const filtered = list.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.owner.toLowerCase().includes(search.toLowerCase()) || c.location.toLowerCase().includes(search.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "admin",
		navItems: adminNav,
		title: "Companies",
		breadcrumbs: [{
			label: "Admin",
			to: "/admin/dashboard"
		}, { label: "Companies" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-w-sm flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Search companies, owners, locations...",
						className: "pl-9",
						value: search,
						onChange: (e) => setSearch(e.target.value)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-sm text-muted-foreground",
					children: [
						"Showing ",
						filtered.length,
						" of ",
						list.length,
						" companies"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-border bg-card shadow-soft overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Company" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Owner" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Location" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Email" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Registered" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Actions"
					})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 7,
					className: "h-32 text-center text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center justify-center space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-8 w-8 text-muted-foreground/55" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No companies found matching search criteria." })]
					})
				}) }) : filtered.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-semibold",
						children: c.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: c.owner }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: c.location }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: c.email }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: c.registeredAt }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompanyStatusBadge, { status: c.status }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2",
							children: [
								c.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									className: "h-8 border-success/30 bg-success/5 text-success hover:bg-success/20",
									onClick: () => handleStatusChange(c.id, "approved"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-1 h-4 w-4" }), " Approve"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									className: "h-8 border-destructive/30 bg-destructive/5 text-destructive hover:bg-destructive/20",
									onClick: () => handleStatusChange(c.id, "rejected"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-1 h-4 w-4" }), " Reject"]
								})] }),
								c.status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									className: "h-8 border-muted text-muted-foreground hover:bg-muted/50",
									onClick: () => handleStatusChange(c.id, "inactive"),
									children: "Deactivate"
								}),
								c.status !== "pending" && c.status !== "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									className: "h-8 border-primary/30 bg-primary/5 text-primary hover:bg-primary/20",
									onClick: () => handleStatusChange(c.id, "approved"),
									children: "Activate"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "destructive",
									className: "h-8 px-2",
									title: "Delete Company",
									onClick: () => handleDelete(c.id, c.name),
									children: "Delete"
								})
							]
						})
					})
				] }, c.id)) })] })
			})]
		})
	});
}
//#endregion
export { AdminCompanies as component };
