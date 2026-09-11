import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { G as Funnel, f as ShoppingCart, y as Search } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as getCmsContentFn } from "./cms-fns-DLQGejY1.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as PublicHeader, t as PublicFooter } from "./public-footer-DV-vvV_G.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as playBellSound, t as api } from "./api-client-CFpYEarF.mjs";
import { a as products, t as categories } from "./mock-data-CcjEcpeo.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Route } from "./products-DrO0VvAC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/products-BTnhqPMd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductsPage() {
	const navigate = useNavigate();
	const searchParams = Route.useSearch();
	const { data: content } = useQuery({
		queryKey: ["cmsContent"],
		queryFn: () => getCmsContentFn()
	});
	const isLoggedIn = typeof window !== "undefined" && localStorage.getItem("mm_role") === "company";
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("all");
	const [categoriesList, setCategoriesList] = (0, import_react.useState)([]);
	const [productsList, setProductsList] = (0, import_react.useState)([]);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)(searchParams.search || "");
	const refreshData = async () => {
		await api.seedInitialDataIfEmpty(categories, products);
		const cats = await api.getCategories();
		setCategoriesList(cats && cats.length > 0 ? cats : categories);
		const prods = await api.getProducts();
		setProductsList(prods && prods.length > 0 ? prods : products);
	};
	(0, import_react.useEffect)(() => {
		refreshData();
	}, []);
	const handleAddToCart = (prod) => {
		if (isLoggedIn) {
			const cartKey = "mm_cart";
			const savedCart = localStorage.getItem(cartKey);
			const cart = savedCart ? JSON.parse(savedCart) : [];
			const defaultVariant = prod.variants[0] || {
				qty: "1 Unit",
				price: 0
			};
			const cartItemId = `${prod.id}_${defaultVariant.qty}`;
			const existing = cart.find((item) => item.cartId === cartItemId);
			if (existing) existing.qty += 1;
			else cart.push({
				cartId: cartItemId,
				id: prod.id,
				name: prod.name,
				category: categoriesList.find((c) => c.id === prod.categoryId)?.name || "Dairy",
				price: defaultVariant.price,
				qty: 1,
				variant: defaultVariant.qty,
				image: prod.image
			});
			localStorage.setItem(cartKey, JSON.stringify(cart));
			playBellSound();
			toast.success(`${prod.name} added to cart!`, { description: "You can keep browsing and adding more items." });
		} else {
			toast.info("Please log in to add products to your cart.");
			navigate({
				to: "/company/login",
				search: { redirect: "/products" }
			});
		}
	};
	const pageData = content?.productsPage;
	const filteredProducts = (productsList && productsList.length > 0 ? productsList : products).filter((p) => p.active !== false).filter((prod) => {
		const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || prod.description.toLowerCase().includes(searchQuery.toLowerCase());
		const matchesCategory = activeCategory === "all" || prod.categoryId === activeCategory;
		return matchesSearch && matchesCategory;
	}).sort((a, b) => a.name.localeCompare(b.name));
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
						className: "py-12 px-6 lg:px-10 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-4xl mx-auto space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl sm:text-5xl font-extrabold text-primary",
								children: pageData?.title ?? "Our Premium Dairy Range"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground text-lg max-w-2xl mx-auto",
								children: pageData?.description ?? "Sourced fresh from clean, local farms."
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "px-6 lg:px-10 max-w-6xl w-full mx-auto mb-8 space-y-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 md:grid-cols-2 rounded-2xl border border-border bg-white p-5 shadow-soft",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "search",
									children: "Search Products"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "search",
										value: searchQuery,
										onChange: (e) => setSearchQuery(e.target.value),
										placeholder: "Search products...",
										className: "pl-9 rounded-xl h-10 border-border"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Quick Category Filter" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2 overflow-x-auto pb-1 scrollbar-none",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: activeCategory === "all" ? "default" : "outline",
										onClick: () => setActiveCategory("all"),
										className: `rounded-full h-9 px-4 text-xs ${activeCategory === "all" ? "bg-primary text-white" : "border-border text-foreground hover:bg-secondary"}`,
										children: "All"
									}), categoriesList.filter((cat) => cat.active !== false).map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: activeCategory === cat.id ? "default" : "outline",
										onClick: () => setActiveCategory(cat.id),
										className: `rounded-full h-9 px-4 text-xs ${activeCategory === cat.id ? "bg-primary text-white" : "border-border text-foreground hover:bg-secondary"}`,
										children: cat.name
									}, cat.id))]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "px-6 lg:px-10 max-w-6xl mx-auto mb-24 w-full",
						children: filteredProducts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center rounded-3xl border border-dashed border-border p-12 bg-white shadow-soft",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "h-10 w-10 mx-auto text-muted-foreground mb-3" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold text-lg",
									children: "No products match your filters"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground mt-1",
									children: "Try adjusting your search queries."
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8",
							children: filteredProducts.map((prod, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "group relative flex flex-col justify-between rounded-3xl border border-border bg-white p-6 shadow-soft card-3d-reveal card-3d-interactive",
								style: { animationDelay: `${idx * 100}ms` },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "aspect-square w-full rounded-2xl bg-secondary/30 overflow-hidden mb-6 flex items-center justify-center p-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: prod.image,
											alt: prod.name,
											className: "max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-xl font-bold text-primary mb-2",
										children: prod.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-sm mb-4 line-clamp-2",
										children: prod.description
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4 pt-4 border-t border-border/60",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-muted-foreground uppercase",
											children: "Variants"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-lg font-extrabold text-primary",
											children: [
												"₹",
												prod.variants[0]?.price,
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs font-normal text-muted-foreground",
													children: [
														" ",
														"/ ",
														prod.variants[0]?.qty
													]
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										onClick: () => handleAddToCart(prod),
										className: "w-full rounded-full bg-primary hover:bg-primary-glow text-white font-semibold cursor-pointer",
										children: ["Add to Cart", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "ml-2 h-4 w-4" })]
									})]
								})]
							}, prod.id))
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicFooter, {})
		]
	});
}
//#endregion
export { ProductsPage as component };
