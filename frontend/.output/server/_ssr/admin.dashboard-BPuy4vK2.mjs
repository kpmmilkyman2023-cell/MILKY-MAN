import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.dashboard-BPuy4vK2.js
var import_jsx_runtime = require_jsx_runtime();
var $$splitComponentImporter = () => import("./admin.dashboard-BGjyi2Qn.mjs");
var Route = createFileRoute("/admin/dashboard")({
	head: () => ({ meta: [{ title: "Admin Dashboard — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
function StatusBadge({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		className: `${{
			pending: "bg-warning/20 text-warning-foreground",
			confirmed: "bg-info/15 text-info",
			packed: "bg-accent text-accent-foreground",
			out_for_delivery: "bg-primary/15 text-primary",
			delivered: "bg-success/20 text-success"
		}[status] ?? ""} hover:opacity-90 capitalize`,
		children: status.replace(/_/g, " ")
	});
}
function CompanyStatusBadge({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		className: `${{
			pending: "bg-warning/20 text-warning-foreground",
			approved: "bg-success/20 text-success",
			rejected: "bg-destructive/15 text-destructive",
			inactive: "bg-muted text-muted-foreground"
		}[status] ?? ""} hover:opacity-90 capitalize`,
		children: status
	});
}
//#endregion
export { Route as n, StatusBadge as r, CompanyStatusBadge as t };
