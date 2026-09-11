import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { A as Menu, J as Facebook, M as Mail, T as Phone, f as ShoppingCart, j as MapPin, t as X, z as Instagram } from "../_libs/lucide-react.mjs";
import { n as Button, t as BrandLogo } from "./button-BTqzCnfc.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as getCmsContentFn } from "./cms-fns-DLQGejY1.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/public-footer-DV-vvV_G.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PublicHeader() {
	useNavigate();
	const isLoggedIn = typeof window !== "undefined" && localStorage.getItem("mm_role") === "company";
	const isAdmin = typeof window !== "undefined" && localStorage.getItem("mm_role") === "admin";
	const [cartCount, setCartCount] = (0, import_react.useState)(0);
	const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const updateCartCount = () => {
			const savedCart = localStorage.getItem("mm_cart");
			if (savedCart) {
				const total = JSON.parse(savedCart).reduce((acc, item) => acc + item.qty, 0);
				setCartCount(total);
			} else setCartCount(0);
		};
		updateCartCount();
		window.addEventListener("storage", updateCartCount);
		const interval = setInterval(updateCartCount, 1e3);
		return () => {
			window.removeEventListener("storage", updateCartCount);
			clearInterval(interval);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-30 w-full border-b border-border bg-white/95 backdrop-blur-md py-4 px-6 lg:px-10 shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl items-center justify-between",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-6 lg:gap-8 md:flex",
					children: [
						{
							label: "Home",
							to: "/"
						},
						{
							label: "About Us",
							to: "/about"
						},
						{
							label: "Products",
							to: "/products"
						},
						{
							label: "Plants",
							to: "/plants"
						},
						{
							label: "Distributors",
							to: "/distributors"
						},
						{
							label: "Contact",
							to: "/contact"
						}
					].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: n.to,
						className: "text-sm font-semibold text-primary transition-colors hover:text-primary-glow",
						activeProps: { className: "text-sm font-bold text-primary border-b-2 border-primary pb-1" },
						activeOptions: { exact: true },
						children: n.label
					}, n.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/admin/login",
							className: "hidden text-xs font-semibold uppercase tracking-wider text-primary/80 hover:text-primary md:inline",
							children: "Admin"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/company/cart",
							title: "View Shopping Cart",
							className: "relative p-2 text-primary hover:text-primary-glow transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "h-6 w-6" }), cartCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -top-1 -right-1 flex h-5 min-w-[20px] px-1 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white shadow-sm",
								children: cartCount
							})]
						}),
						isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/admin/dashboard",
							className: "hidden md:inline-block",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "h-10 rounded-full bg-emerald-700 px-5 font-semibold text-white shadow-soft hover:bg-emerald-800 transition-all hover:scale-105 duration-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin Panel" })
							})
						}) : isLoggedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/company/dashboard",
							className: "hidden md:inline-block",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "h-10 rounded-full bg-primary px-5 font-semibold text-primary-foreground shadow-soft hover:bg-primary-glow transition-all hover:scale-105 duration-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dashboard" })
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/company/login",
							className: "hidden md:inline-block",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "h-10 rounded-full bg-primary px-5 font-semibold text-primary-foreground shadow-soft hover:bg-primary-glow transition-all hover:scale-105 duration-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Log In" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "ml-2 h-4 w-4" })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setMobileMenuOpen(!mobileMenuOpen),
							className: "flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary hover:bg-accent md:hidden",
							"aria-label": "Toggle navigation menu",
							children: mobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
						})
					]
				})
			]
		}), mobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-4 border-t border-border pt-4 md:hidden animate-in fade-in slide-in-from-top-5 duration-200",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "flex flex-col gap-3",
				children: [
					{
						label: "Home",
						to: "/"
					},
					{
						label: "About Us",
						to: "/about"
					},
					{
						label: "Products",
						to: "/products"
					},
					{
						label: "Plants",
						to: "/plants"
					},
					{
						label: "Distributors",
						to: "/distributors"
					},
					{
						label: "Contact",
						to: "/contact"
					}
				].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: n.to,
					onClick: () => setMobileMenuOpen(false),
					className: "text-sm font-semibold text-primary px-2 py-2 rounded hover:bg-accent transition-colors",
					activeProps: { className: "text-sm font-bold text-primary bg-accent px-2 py-2 rounded" },
					activeOptions: { exact: true },
					children: n.label
				}, n.label))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 border-t border-border pt-3",
				children: [isLoggedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/company/dashboard",
					onClick: () => setMobileMenuOpen(false),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "w-full h-10 rounded-full bg-primary font-semibold text-primary-foreground shadow-soft",
						children: "Dashboard"
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/company/login",
					onClick: () => setMobileMenuOpen(false),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "w-full h-10 rounded-full bg-primary font-semibold text-primary-foreground shadow-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Log In" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "ml-2 h-4 w-4" })]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/admin/login",
					onClick: () => setMobileMenuOpen(false),
					className: "text-center text-xs font-semibold uppercase tracking-wider text-primary/80 py-2 hover:text-primary mt-2",
					children: "Admin Portal"
				})]
			})]
		})]
	});
}
var WhatsAppIcon = (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
	fill: "currentColor",
	viewBox: "0 0 24 24",
	width: "1.2em",
	height: "1.2em",
	className: props.className,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.977 14.07 1.947 12.009 1.947c-5.437 0-9.863 4.373-9.866 9.801 0 1.708.47 3.376 1.359 4.847l-.992 3.627 3.738-.971zm11.387-5.24c-.27-.135-1.602-.79-1.85-.88-.25-.09-.43-.135-.61.135-.18.27-.7 1-.857 1.17-.157.18-.315.2-.585.065-.27-.136-1.14-.42-2.172-1.342-.803-.715-1.343-1.6-1.5-1.87-.157-.27-.017-.417.118-.552.12-.123.27-.315.405-.47.135-.158.18-.27.27-.45.09-.18.044-.338-.022-.472-.068-.135-.61-1.472-.837-2.013-.22-.53-.443-.457-.61-.466-.156-.008-.336-.01-.516-.01s-.472.067-.72.336c-.246.27-.942.922-.942 2.251 0 1.33.967 2.614 1.101 2.8 1.34 1.77 3.1 2.7 4.75 3.32.9.34 1.7.3 2.33.2.7-.1 2.15-.88 2.45-1.73.3-.85.3-1.58.2-1.73-.1-.15-.3-.24-.57-.375z" })
});
function PublicFooter() {
	const { data: content } = useQuery({
		queryKey: ["cmsContent"],
		queryFn: () => getCmsContentFn()
	});
	const contact = content?.contact;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border bg-card pt-16 pb-12 px-6 lg:px-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 md:grid-cols-3 items-start",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground leading-relaxed",
								children: "Premium dairy products delivered fresh to your store every morning. Direct from local farms."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4 pt-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://wa.me/912288889999",
										target: "_blank",
										rel: "noopener noreferrer",
										className: "h-9 w-9 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground hover:bg-success hover:text-white transition-all duration-300",
										title: "WhatsApp Support",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-5 w-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://facebook.com/milkyman",
										target: "_blank",
										rel: "noopener noreferrer",
										className: "h-9 w-9 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground hover:bg-blue-600 hover:text-white transition-all duration-300",
										title: "Facebook",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, { className: "h-5 w-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://instagram.com/milkyman",
										target: "_blank",
										rel: "noopener noreferrer",
										className: "h-9 w-9 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground hover:bg-pink-600 hover:text-white transition-all duration-300",
										title: "Instagram",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-5 w-5" })
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 md:pl-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-bold uppercase tracking-wider text-foreground",
							children: "Navigation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2 text-sm font-medium text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/",
									className: "hover:text-primary transition-colors py-0.5",
									children: "Home"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/about",
									className: "hover:text-primary transition-colors py-0.5",
									children: "About"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/products",
									className: "hover:text-primary transition-colors py-0.5",
									children: "Products"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/plants",
									className: "hover:text-primary transition-colors py-0.5",
									children: "Plants"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/distributors",
									className: "hover:text-primary transition-colors py-0.5",
									children: "Distributors"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/contact",
									className: "hover:text-primary transition-colors py-0.5",
									children: "Contact"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-bold uppercase tracking-wider text-foreground",
							children: "Contact Us"
						}), contact ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4.5 w-4.5 text-primary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "leading-snug",
										children: contact.address
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4.5 w-4.5 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: contact.phone })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4.5 w-4.5 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: contact.email })]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Loading contact details..."
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-border/50 pt-8 mt-12 flex flex-col sm:flex-row justify-between items-center text-xs text-muted-foreground gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" D+ Milky Man. All rights reserved."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin/dashboard",
						className: "inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-600/10 text-emerald-600 hover:bg-emerald-600/20 text-xs font-bold transition-colors",
						children: "Return to Admin Panel →"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider",
						children: "Purity & Quality Guaranteed"
					})]
				})]
			})]
		})
	});
}
//#endregion
export { PublicHeader as n, PublicFooter as t };
