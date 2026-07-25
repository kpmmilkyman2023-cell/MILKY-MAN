import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/company.products-Bo1i2DXw.js
var $$splitComponentImporter = () => import("./company.products-DFnzGy_7.mjs");
var Route = createFileRoute("/company/products")({
	validateSearch: (search) => {
		return { search: search.search || void 0 };
	},
	head: () => ({ meta: [{ title: "Company Products — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
