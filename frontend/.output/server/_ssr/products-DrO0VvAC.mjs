import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/products-DrO0VvAC.js
var $$splitComponentImporter = () => import("./products-BTnhqPMd.mjs");
var Route = createFileRoute("/products")({
	validateSearch: (search) => {
		return { search: search.search || void 0 };
	},
	head: () => ({ meta: [{ title: "Products — D+ Milky Man" }, {
		name: "description",
		content: "Explore D+ Milky Man farm-fresh dairy collection including full cream milk, ghee, paneer, and curd."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
