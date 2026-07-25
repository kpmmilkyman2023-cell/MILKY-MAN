import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as objectType, r as stringType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/company.login-BC4sT0nO.js
var $$splitComponentImporter = () => import("./company.login-BuC5GH-3.mjs");
var Route = createFileRoute("/company/login")({
	validateSearch: (search) => {
		return { redirect: search.redirect || void 0 };
	},
	head: () => ({ meta: [{ title: "Company Login — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
objectType({
	email: stringType().trim().email("Enter a valid email").max(255),
	password: stringType().min(6, "Password must be at least 6 characters").max(100)
});
//#endregion
export { Route as t };
