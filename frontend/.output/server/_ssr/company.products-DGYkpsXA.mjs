import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { B as Info, G as Funnel, f as ShoppingCart, ot as Check, y as Search } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as companyNav, t as AppShell } from "./navigation-DcEedetc.mjs";
import { t as api } from "./api-client-CFpYEarF.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-CwLzEEob.mjs";
import { t as Route } from "./company.products-lGsDP-t2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/company.products-DGYkpsXA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CompanyProductsPage() {
	useNavigate();
	const [searchQuery, setSearchQuery] = (0, import_react.useState)(Route.useSearch().search || "");
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("all");
	const [selectedProduct, setSelectedProduct] = (0, import_react.useState)(null);
	const [selectedQtyVariant, setSelectedQtyVariant] = (0, import_react.useState)(null);
	const [orderQty, setOrderQty] = (0, import_react.useState)(1);
	const [categoriesList, setCategoriesList] = (0, import_react.useState)([]);
	const [productsList, setProductsList] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const refreshData = async () => {
			const cats = await api.getCategories();
			setCategoriesList(cats);
			const prods = await api.getProducts();
			setProductsList(prods);
		};
		refreshData();
	}, []);
	const handleAddToCart = (prod, variant, count) => {
		const cartKey = "mm_cart";
		const savedCart = localStorage.getItem(cartKey);
		const cart = savedCart ? JSON.parse(savedCart) : [];
		const cartItemId = `${prod.id}_${variant.qty}`;
		const existing = cart.find((item) => item.cartId === cartItemId);
		if (existing) existing.qty += count;
		else cart.push({
			cartId: cartItemId,
			id: prod.id,
			name: prod.name,
			category: categoriesList.find((c) => c.id === prod.categoryId)?.name || "Dairy",
			price: variant.price,
			qty: count,
			variant: variant.qty,
			image: prod.image
		});
		localStorage.setItem(cartKey, JSON.stringify(cart));
		toast.success(`${prod.name} (${variant.qty} x ${count}) added to cart!`);
		setSelectedProduct(null);
		setOrderQty(1);
	};
	const handleOpenDetails = (prod) => {
		setSelectedProduct(prod);
		setSelectedQtyVariant(prod.variants[0] || null);
		setOrderQty(1);
	};
	const filteredProducts = productsList.filter((prod) => {
		const isCatActive = categoriesList.find((c) => c.id === prod.categoryId)?.active !== false;
		const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || prod.description.toLowerCase().includes(searchQuery.toLowerCase());
		const matchesCategory = selectedCategory === "all" || prod.categoryId === selectedCategory;
		return prod.active !== false && isCatActive && matchesSearch && matchesCategory;
	}).sort((a, b) => a.name.localeCompare(b.name));
	const activeCategoriesList = categoriesList.filter((c) => c.active !== false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "company",
		navItems: companyNav,
		title: "Order Products",
		breadcrumbs: [{
			label: "Home",
			to: "/company/dashboard"
		}, { label: "Products" }],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft md:flex-row md:items-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "search",
							children: "Search Products"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "search",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								placeholder: "Search by name, description...",
								className: "pl-9 h-11 rounded-xl"
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2 overflow-x-auto pb-2 scrollbar-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: selectedCategory === "all" ? "default" : "outline",
						onClick: () => setSelectedCategory("all"),
						className: cn("rounded-full whitespace-nowrap px-6", selectedCategory === "all" ? "bg-primary text-white" : "border-border text-foreground hover:bg-secondary"),
						children: "All Categories"
					}), activeCategoriesList.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: selectedCategory === cat.id ? "default" : "outline",
						onClick: () => setSelectedCategory(cat.id),
						className: cn("rounded-full whitespace-nowrap px-6", selectedCategory === cat.id ? "bg-primary text-white" : "border-border text-foreground hover:bg-secondary"),
						children: cat.name
					}, cat.id))]
				}),
				filteredProducts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "h-10 w-10 text-muted-foreground mb-3" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold text-lg",
							children: "No products found"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground max-w-sm mt-1",
							children: "Try adjusting your search query or switching categories to find what you're looking for."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
					children: filteredProducts.map((prod) => {
						const defaultVariant = prod.variants[0];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "group flex flex-col justify-between rounded-3xl border border-border bg-card p-5 shadow-soft hover:shadow-elevated transition-all duration-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative aspect-square w-full rounded-2xl bg-secondary/30 overflow-hidden mb-4 flex items-center justify-center p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: prod.image,
										alt: prod.name,
										className: "max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-background border border-border shadow-sm",
										children: categoriesList.find((c) => c.id === prod.categoryId)?.name || "Dairy"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors",
									children: prod.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-xs mt-1 line-clamp-2 min-h-[2rem]",
									children: prod.description
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 pt-3 border-t border-border/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] uppercase font-bold text-muted-foreground",
										children: "Price starting from"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-lg font-extrabold text-primary leading-none mt-0.5",
										children: [
											"₹",
											defaultVariant?.price,
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-muted-foreground",
												children: [" / ", defaultVariant?.qty]
											})
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] uppercase font-bold text-muted-foreground block",
											children: "Stock"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: cn("text-xs font-semibold", prod.stock > 50 ? "text-success" : prod.stock > 10 ? "text-warning" : "text-destructive"),
											children: [prod.stock, " units"]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										onClick: () => handleOpenDetails(prod),
										className: "rounded-full text-xs h-10 border-border text-foreground hover:bg-secondary cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-4 w-4 mr-1.5" }), "Details"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										onClick: () => handleAddToCart(prod, defaultVariant, 1),
										className: "rounded-full text-xs h-10 bg-primary hover:bg-primary-glow text-white cursor-pointer",
										disabled: prod.stock === 0,
										children: ["Add to Cart", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "h-4 w-4 ml-1.5" })]
									})]
								})]
							})]
						}, prod.id);
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: selectedProduct !== null,
			onOpenChange: (open) => !open && setSelectedProduct(null),
			children: selectedProduct && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "sm:max-w-[500px] rounded-3xl p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "text-2xl font-bold text-primary",
						children: selectedProduct.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
						className: "text-sm",
						children: ["Category: ", categoriesList.find((c) => c.id === selectedProduct.categoryId)?.name || "Dairy"]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-h-[60vh] overflow-y-auto pr-2 space-y-6 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "aspect-[4/3] w-full rounded-2xl bg-secondary/30 flex items-center justify-center p-6 border border-border/40",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: selectedProduct.image,
								alt: selectedProduct.name,
								className: "max-h-full object-contain"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1",
									children: "Description"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-foreground",
									children: selectedProduct.description
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1",
										children: "Availability"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("text-sm font-semibold", selectedProduct.stock > 0 ? "text-success" : "text-destructive"),
										children: selectedProduct.stock > 0 ? `In Stock (${selectedProduct.stock} units)` : "Out of Stock"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1",
										children: "Brand Integrity"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-medium text-muted-foreground flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-success" }), " 100% Fresh Dairy"]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2",
									children: "Select Quantity Option"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-2",
									children: selectedProduct.variants.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSelectedQtyVariant(v),
										className: cn("flex flex-col items-center justify-center p-3 rounded-2xl border transition-all text-center", selectedQtyVariant?.qty === v.qty ? "border-primary bg-primary/5 text-primary ring-2 ring-primary/20" : "border-border bg-card text-foreground hover:bg-secondary"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-sm",
											children: v.qty
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-bold mt-1 text-primary",
											children: ["₹", v.price]
										})]
									}, v.qty))
								})] }),
								selectedQtyVariant && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-t border-border/60 pt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
											children: "Order Quantity"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-lg font-extrabold text-foreground",
											children: ["Total: ₹", (selectedQtyVariant.price * orderQty).toLocaleString()]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "outline",
												size: "icon",
												className: "h-9 w-9 rounded-full",
												onClick: () => setOrderQty(Math.max(1, orderQty - 1)),
												disabled: orderQty <= 1,
												children: "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-lg w-6 text-center",
												children: orderQty
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "outline",
												size: "icon",
												className: "h-9 w-9 rounded-full",
												onClick: () => setOrderQty(Math.min(selectedProduct.stock, orderQty + 1)),
												disabled: orderQty >= selectedProduct.stock,
												children: "+"
											})
										]
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
						className: "gap-2 sm:gap-0 pt-4 border-t border-border/60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							className: "rounded-full flex-1",
							onClick: () => setSelectedProduct(null),
							children: "Continue Shopping"
						}), selectedQtyVariant && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							className: "rounded-full bg-primary hover:bg-primary-glow text-white flex-1",
							onClick: () => handleAddToCart(selectedProduct, selectedQtyVariant, orderQty),
							disabled: selectedProduct.stock === 0,
							children: ["Add to Cart", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "ml-2 h-4 w-4" })]
						})]
					})
				]
			})
		})]
	});
}
//#endregion
export { CompanyProductsPage as component };
