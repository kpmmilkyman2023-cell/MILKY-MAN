import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { r as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { n as Route$22 } from "./admin.dashboard-IMkFLy3C.mjs";
import { n as objectType, r as stringType, t as literalType } from "../_libs/zod.mjs";
import { t as Route$23 } from "./company.login-BC4sT0nO.mjs";
import { t as Route$24 } from "./company.products-Bo1i2DXw.mjs";
import { t as Route$25 } from "./products-pwrc5BTS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CFEGDV34.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BL2mtZBI.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	window.__lovableReportRuntimeError?.({
		message,
		stack: error instanceof Error ? error.stack : void 0,
		filename: window.location.pathname
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-7xl font-extrabold text-primary",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-glow",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-glow",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$21 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "D+ Milky Man — Fresh Dairy Delivered" },
			{
				name: "description",
				content: "Premium milk, ghee, paneer & dairy essentials delivered fresh every morning by D+ Milky Man."
			},
			{
				name: "author",
				content: "D+ Milky Man"
			},
			{
				property: "og:title",
				content: "D+ Milky Man — Fresh Dairy Delivered"
			},
			{
				property: "og:description",
				content: "Premium dairy essentials delivered fresh every morning."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$21.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			position: "top-right",
			richColors: true
		})]
	});
}
var $$splitComponentImporter$20 = () => import("./routes-C_jYy1Bk.mjs");
var Route$20 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "D+ Milky Man — Fresh Dairy Delivered Every Morning" },
		{
			name: "description",
			content: "Premium milk, ghee, paneer & dairy essentials delivered fresh to your doorstep. Order from D+ Milky Man today."
		},
		{
			property: "og:title",
			content: "D+ Milky Man — Fresh Dairy Delivered"
		},
		{
			property: "og:description",
			content: "Premium milk, ghee, paneer & dairy essentials delivered fresh every morning."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
var $$splitComponentImporter$19 = () => import("./about-Cqj4R453.mjs");
var Route$19 = createFileRoute("/about")({
	head: () => ({ meta: [{ title: "About Us — D+ Milky Man" }, {
		name: "description",
		content: "Learn about the heritage, purity, and technology behind D+ Milky Man."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var $$splitComponentImporter$18 = () => import("./contact-DPDLsD-M.mjs");
var Route$18 = createFileRoute("/contact")({
	head: () => ({ meta: [{ title: "Contact Us — D+ Milky Man" }, {
		name: "description",
		content: "Get in touch with customer care or support teams at D+ Milky Man."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./distributors-DH-4dIgX.mjs");
var Route$17 = createFileRoute("/distributors")({
	head: () => ({ meta: [{ title: "Be a Distributor — D+ Milky Man" }, {
		name: "description",
		content: "Join India's fastest growing fresh dairy distribution network today."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./plants-C26XuU0T.mjs");
var Route$16 = createFileRoute("/plants")({
	head: () => ({ meta: [{ title: "Processing Plants — D+ Milky Man" }, {
		name: "description",
		content: "Explore our state-of-the-art pasteurization and packaging plants."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./admin.categories-Cnu38TQS.mjs");
var Route$15 = createFileRoute("/admin/categories")({
	head: () => ({ meta: [{ title: "Manage Categories — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./admin.cms-Crs9ZMyY.mjs");
var Route$14 = createFileRoute("/admin/cms")({
	head: () => ({ meta: [{ title: "CMS Management — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./admin.companies-Bn_Zt6JW.mjs");
var Route$13 = createFileRoute("/admin/companies")({
	head: () => ({ meta: [{ title: "Manage Companies — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./admin.login-D6KvkL_d.mjs");
var Route$12 = createFileRoute("/admin/login")({
	head: () => ({ meta: [{ title: "Admin Login — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
objectType({
	email: stringType().trim().email("Enter a valid email").max(255),
	password: stringType().min(6, "Password must be at least 6 characters").max(100)
});
var $$splitComponentImporter$11 = () => import("./admin.orders-RxOSDfwy.mjs");
var Route$11 = createFileRoute("/admin/orders")({
	head: () => ({ meta: [{ title: "Manage Orders — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./admin.products-BmyeOo5D.mjs");
var Route$10 = createFileRoute("/admin/products")({
	head: () => ({ meta: [{ title: "Manage Products — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./admin.reports-Cg6wekNw.mjs");
var Route$9 = createFileRoute("/admin/reports")({
	head: () => ({ meta: [{ title: "Reports & Analytics — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./admin.settings-2ZLkgcgH.mjs");
var Route$8 = createFileRoute("/admin/settings")({
	head: () => ({ meta: [{ title: "System Settings — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./company.cart-mCUYvBEd.mjs");
var Route$7 = createFileRoute("/company/cart")({
	head: () => ({ meta: [{ title: "Shopping Cart — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./company.dashboard-DTijWMaK.mjs");
var Route$6 = createFileRoute("/company/dashboard")({
	head: () => ({ meta: [{ title: "Dashboard — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./company.notifications-DwRalDmU.mjs");
var Route$5 = createFileRoute("/company/notifications")({
	head: () => ({ meta: [{ title: "Notifications — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./company.order-history-6QnI5qtO.mjs");
var Route$4 = createFileRoute("/company/order-history")({
	head: () => ({ meta: [{ title: "Order History — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./company.orders-Cr7QNUj5.mjs");
var Route$3 = createFileRoute("/company/orders")({
	head: () => ({ meta: [{ title: "My Orders — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./company.profile-CA_hsuI1.mjs");
var Route$2 = createFileRoute("/company/profile")({
	head: () => ({ meta: [{ title: "Company Profile — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
objectType({
	companyName: stringType().trim().min(2, "Company name is required"),
	ownerName: stringType().trim().min(2, "Owner name is required"),
	location: stringType().trim().min(2, "Location is required"),
	password: stringType().optional().or(literalType(""))
});
var $$splitComponentImporter$1 = () => import("./company.register-fC1H7qz1.mjs");
var Route$1 = createFileRoute("/company/register")({
	head: () => ({ meta: [{ title: "Register Company — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
objectType({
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
var $$splitComponentImporter = () => import("./company.settings-Ccx7X7KQ.mjs");
var Route = createFileRoute("/company/settings")({
	head: () => ({ meta: [{ title: "Settings — D+ Milky Man" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
objectType({
	currentPassword: stringType().min(1, "Current password is required"),
	newPassword: stringType().min(6, "New password must be at least 6 characters"),
	confirmNewPassword: stringType()
}).refine((data) => data.newPassword === data.confirmNewPassword, {
	path: ["confirmNewPassword"],
	message: "Passwords do not match"
});
var rootRouteChildren = {
	IndexRoute: Route$20.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$21
	}),
	AboutRoute: Route$19.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$21
	}),
	ContactRoute: Route$18.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$21
	}),
	DistributorsRoute: Route$17.update({
		id: "/distributors",
		path: "/distributors",
		getParentRoute: () => Route$21
	}),
	PlantsRoute: Route$16.update({
		id: "/plants",
		path: "/plants",
		getParentRoute: () => Route$21
	}),
	ProductsRoute: Route$25.update({
		id: "/products",
		path: "/products",
		getParentRoute: () => Route$21
	}),
	AdminCategoriesRoute: Route$15.update({
		id: "/admin/categories",
		path: "/admin/categories",
		getParentRoute: () => Route$21
	}),
	AdminCmsRoute: Route$14.update({
		id: "/admin/cms",
		path: "/admin/cms",
		getParentRoute: () => Route$21
	}),
	AdminCompaniesRoute: Route$13.update({
		id: "/admin/companies",
		path: "/admin/companies",
		getParentRoute: () => Route$21
	}),
	AdminDashboardRoute: Route$22.update({
		id: "/admin/dashboard",
		path: "/admin/dashboard",
		getParentRoute: () => Route$21
	}),
	AdminLoginRoute: Route$12.update({
		id: "/admin/login",
		path: "/admin/login",
		getParentRoute: () => Route$21
	}),
	AdminOrdersRoute: Route$11.update({
		id: "/admin/orders",
		path: "/admin/orders",
		getParentRoute: () => Route$21
	}),
	AdminProductsRoute: Route$10.update({
		id: "/admin/products",
		path: "/admin/products",
		getParentRoute: () => Route$21
	}),
	AdminReportsRoute: Route$9.update({
		id: "/admin/reports",
		path: "/admin/reports",
		getParentRoute: () => Route$21
	}),
	AdminSettingsRoute: Route$8.update({
		id: "/admin/settings",
		path: "/admin/settings",
		getParentRoute: () => Route$21
	}),
	CompanyCartRoute: Route$7.update({
		id: "/company/cart",
		path: "/company/cart",
		getParentRoute: () => Route$21
	}),
	CompanyDashboardRoute: Route$6.update({
		id: "/company/dashboard",
		path: "/company/dashboard",
		getParentRoute: () => Route$21
	}),
	CompanyLoginRoute: Route$23.update({
		id: "/company/login",
		path: "/company/login",
		getParentRoute: () => Route$21
	}),
	CompanyNotificationsRoute: Route$5.update({
		id: "/company/notifications",
		path: "/company/notifications",
		getParentRoute: () => Route$21
	}),
	CompanyOrderHistoryRoute: Route$4.update({
		id: "/company/order-history",
		path: "/company/order-history",
		getParentRoute: () => Route$21
	}),
	CompanyOrdersRoute: Route$3.update({
		id: "/company/orders",
		path: "/company/orders",
		getParentRoute: () => Route$21
	}),
	CompanyProductsRoute: Route$24.update({
		id: "/company/products",
		path: "/company/products",
		getParentRoute: () => Route$21
	}),
	CompanyProfileRoute: Route$2.update({
		id: "/company/profile",
		path: "/company/profile",
		getParentRoute: () => Route$21
	}),
	CompanyRegisterRoute: Route$1.update({
		id: "/company/register",
		path: "/company/register",
		getParentRoute: () => Route$21
	}),
	CompanySettingsRoute: Route.update({
		id: "/company/settings",
		path: "/company/settings",
		getParentRoute: () => Route$21
	})
};
var routeTree = Route$21._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
