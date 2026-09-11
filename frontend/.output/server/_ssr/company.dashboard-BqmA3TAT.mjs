import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { $ as Clock, D as Package, V as IndianRupee, c as TrendingUp, d as Sparkles, et as ClipboardList, f as ShoppingCart, i as User, k as MessageSquare, n as Wallet, nt as CircleQuestionMark, ot as Check, p as ShoppingBag, rt as CirclePlus, s as Truck, st as ChartColumn } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as companyNav, n as StatCard, t as AppShell } from "./navigation-DcEedetc.mjs";
import { t as api } from "./api-client-CFpYEarF.mjs";
import { r as StatusBadge } from "./admin.dashboard-BBCwAp2a.mjs";
import { a as YAxis, d as Pie, f as Cell, l as CartesianGrid, m as Tooltip, n as PieChart, o as XAxis, p as ResponsiveContainer, r as BarChart, s as Area, t as AreaChart, u as Bar } from "../_libs/recharts+[...].mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-CwLzEEob.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/company.dashboard-BqmA3TAT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var mockSpendingData = [
	{
		month: "Jan",
		spend: 4500
	},
	{
		month: "Feb",
		spend: 8200
	},
	{
		month: "Mar",
		spend: 9500
	},
	{
		month: "Apr",
		spend: 11e3
	},
	{
		month: "May",
		spend: 12800
	},
	{
		month: "Jun",
		spend: 14200
	},
	{
		month: "Jul",
		spend: 16800
	}
];
var mockDailyTrend = [
	{
		name: "Mon",
		orders: 2
	},
	{
		name: "Tue",
		orders: 5
	},
	{
		name: "Wed",
		orders: 3
	},
	{
		name: "Thu",
		orders: 8
	},
	{
		name: "Fri",
		orders: 6
	},
	{
		name: "Sat",
		orders: 9
	},
	{
		name: "Sun",
		orders: 4
	}
];
var mockWeeklyTrend = [
	{
		name: "W1",
		orders: 15
	},
	{
		name: "W2",
		orders: 25
	},
	{
		name: "W3",
		orders: 20
	},
	{
		name: "W4",
		orders: 32
	}
];
var mockMonthlyTrend = [
	{
		name: "Jan",
		orders: 45
	},
	{
		name: "Feb",
		orders: 60
	},
	{
		name: "Mar",
		orders: 55
	},
	{
		name: "Apr",
		orders: 75
	},
	{
		name: "May",
		orders: 90
	},
	{
		name: "Jun",
		orders: 85
	},
	{
		name: "Jul",
		orders: 110
	}
];
var mockYearlyTrend = [
	{
		name: "2023",
		orders: 650
	},
	{
		name: "2024",
		orders: 850
	},
	{
		name: "2025",
		orders: 1100
	},
	{
		name: "2026",
		orders: 1450
	}
];
var COLORS = [
	"#00A859",
	"#007BFF",
	"#FFC107",
	"#DC3545",
	"#6F42C1"
];
function CompanyDashboard() {
	const navigate = useNavigate();
	const [orders, setOrders] = (0, import_react.useState)([]);
	const [productsList, setProductsList] = (0, import_react.useState)([]);
	const [showAdminContact, setShowAdminContact] = (0, import_react.useState)(false);
	const [trendRange, setTrendRange] = (0, import_react.useState)("daily");
	(0, import_react.useEffect)(() => {
		const refreshData = async () => {
			const orderList = await api.getOrders();
			setOrders(orderList);
			const prodList = await api.getProducts();
			setProductsList(prodList);
		};
		refreshData();
	}, []);
	const myOrders = orders.filter((o) => o.companyId === "c1");
	const totalOrders = myOrders.length;
	const pendingOrders = myOrders.filter((o) => o.status === "pending").length;
	const processingOrders = myOrders.filter((o) => o.status === "confirmed" || o.status === "packed").length;
	const outForDeliveryOrders = myOrders.filter((o) => o.status === "out_for_delivery").length;
	const deliveredOrders = myOrders.filter((o) => o.status === "delivered").length;
	const paidOrders = myOrders.filter((o) => o.payment === "paid").length;
	const totalPurchaseAmount = myOrders.reduce((sum, o) => sum + o.amount, 0);
	const productsPurchasedMonth = myOrders.filter((o) => o.orderedAt.startsWith("2026-07")).reduce((sum, o) => sum + o.items.reduce((s, item) => s + item.qty, 0), 0);
	const getTrendData = () => {
		if (trendRange === "daily") return mockDailyTrend;
		if (trendRange === "weekly") return mockWeeklyTrend;
		if (trendRange === "monthly") return mockMonthlyTrend;
		return mockYearlyTrend;
	};
	const productOrderCounts = {};
	myOrders.forEach((order) => {
		order.items.forEach((item) => {
			productOrderCounts[item.productName] = (productOrderCounts[item.productName] || 0) + item.qty;
		});
	});
	const mostOrderedProducts = Object.entries(productOrderCounts).map(([name, value]) => ({
		name,
		value
	})).sort((a, b) => b.value - a.value).slice(0, 5);
	const handleAddToCart = (prod) => {
		const cartKey = "mm_cart";
		const saved = localStorage.getItem(cartKey);
		const cart = saved ? JSON.parse(saved) : [];
		const defaultVariant = prod.variants[0];
		const cartItemId = `${prod.id}_${defaultVariant.qty}`;
		const existing = cart.find((item) => item.cartId === cartItemId);
		if (existing) existing.qty += 1;
		else cart.push({
			cartId: cartItemId,
			id: prod.id,
			name: prod.name,
			category: "Dairy",
			price: defaultVariant.price,
			qty: 1,
			variant: defaultVariant.qty,
			image: prod.image
		});
		localStorage.setItem(cartKey, JSON.stringify(cart));
		toast.success(`${prod.name} added to cart!`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "company",
		navItems: companyNav,
		title: "Company Dashboard",
		breadcrumbs: [{
			label: "Home",
			to: "/company/dashboard"
		}, { label: "Dashboard" }],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl bg-gradient-hero p-6 sm:p-8 text-white shadow-soft relative overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-4 translate-y-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-64 w-64" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl sm:text-3xl font-extrabold",
							children: "Welcome back to Milky Man!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-white/80 text-sm sm:text-base mt-2 max-w-xl",
							children: "Order premium pasteurized milk, butter, cottage cheese, paneer, and curd delivered straight to your commercial outlets."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => navigate({ to: "/company/products" }),
								className: "rounded-full bg-white hover:bg-white/90 text-primary font-semibold shadow-sm cursor-pointer",
								children: "Order Dairy Stock"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								onClick: () => setShowAdminContact(true),
								className: "rounded-full border-white/40 text-primary hover:bg-white/10 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-4 w-4 mr-2" }), "Contact Admin Support"]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Total Orders",
							value: totalOrders,
							hint: "All placed stock orders",
							icon: ShoppingBag
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Pending Orders",
							value: pendingOrders,
							hint: "Awaiting processing",
							icon: Clock,
							tone: "warning"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Out for Delivery",
							value: outForDeliveryOrders,
							hint: "En route to outlets",
							icon: Truck,
							tone: "info"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Delivered Orders",
							value: deliveredOrders,
							hint: "Successfully received",
							icon: Check,
							tone: "success"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Paid Orders",
							value: paidOrders,
							hint: "Settled payments",
							icon: Wallet,
							tone: "success"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Processing",
							value: processingOrders,
							hint: "Confirmed or packed",
							icon: ClipboardList,
							tone: "warning"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Total Value",
							value: `₹${totalPurchaseAmount.toLocaleString()}`,
							hint: "Lifetime procurement spend",
							icon: IndianRupee
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Purchases This Month",
							value: `${productsPurchasedMonth} units`,
							hint: "Stock units ordered in July",
							icon: Package,
							tone: "info"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-bold text-foreground mb-4",
					children: "Quick Actions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => navigate({ to: "/company/products" }),
							className: "h-24 rounded-2xl border-border bg-card flex flex-col justify-center gap-2 text-foreground hover:bg-primary/5 hover:border-primary/50 shadow-soft transition-all duration-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-6 w-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold",
								children: "Browse Products"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => navigate({ to: "/company/cart" }),
							className: "h-24 rounded-2xl border-border bg-card flex flex-col justify-center gap-2 text-foreground hover:bg-primary/5 hover:border-primary/50 shadow-soft transition-all duration-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "h-6 w-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold",
								children: "View Cart"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => navigate({ to: "/company/products" }),
							className: "h-24 rounded-2xl border-border bg-card flex flex-col justify-center gap-2 text-foreground hover:bg-primary/5 hover:border-primary/50 shadow-soft transition-all duration-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlus, { className: "h-6 w-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold",
								children: "Place New Order"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => navigate({ to: "/company/orders" }),
							className: "h-24 rounded-2xl border-border bg-card flex flex-col justify-center gap-2 text-foreground hover:bg-primary/5 hover:border-primary/50 shadow-soft transition-all duration-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-6 w-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold",
								children: "View Orders"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => navigate({ to: "/company/profile" }),
							className: "h-24 rounded-2xl border-border bg-card flex flex-col justify-center gap-2 text-foreground hover:bg-primary/5 hover:border-primary/50 shadow-soft transition-all duration-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-6 w-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold",
								children: "Update Profile"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => setShowAdminContact(true),
							className: "h-24 rounded-2xl border-border bg-card flex flex-col justify-center gap-2 text-foreground hover:bg-primary/5 hover:border-primary/50 shadow-soft transition-all duration-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-6 w-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold",
								children: "Contact Admin"
							})]
						})
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 lg:grid-cols-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-border bg-card p-5 shadow-soft lg:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-center justify-between flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-bold text-foreground",
									children: "Procurement Purchase Trends"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex bg-secondary p-1 rounded-full text-xs",
								children: [
									"daily",
									"weekly",
									"monthly",
									"yearly"
								].map((range) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setTrendRange(range),
									className: `px-3 py-1 rounded-full capitalize font-semibold transition-all ${trendRange === range ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
									children: range
								}, range))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-72 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
									data: getTrendData(),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
											id: "colorOrders",
											x1: "0",
											y1: "0",
											x2: "0",
											y2: "1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "5%",
												stopColor: "#00A859",
												stopOpacity: .4
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "95%",
												stopColor: "#00A859",
												stopOpacity: 0
											})]
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
											strokeDasharray: "3 3",
											strokeOpacity: .2
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											dataKey: "name",
											stroke: "#888888",
											fontSize: 12,
											tickLine: false,
											axisLine: false
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											stroke: "#888888",
											fontSize: 12,
											tickLine: false,
											axisLine: false
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
											type: "monotone",
											dataKey: "orders",
											stroke: "#00A859",
											strokeWidth: 3,
											fillOpacity: 1,
											fill: "url(#colorOrders)"
										})
									]
								})
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-border bg-card p-5 shadow-soft space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-bold text-foreground",
								children: "Monthly Procurement Spend (INR)"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-44 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
									data: mockSpendingData,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
											strokeDasharray: "3 3",
											strokeOpacity: .1
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											dataKey: "month",
											stroke: "#888888",
											fontSize: 10,
											tickLine: false,
											axisLine: false
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											stroke: "#888888",
											fontSize: 10,
											tickLine: false,
											axisLine: false
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (value) => [`₹${value}`, "Spent"] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
											dataKey: "spend",
											fill: "#007BFF",
											radius: [
												4,
												4,
												0,
												0
											]
										})
									]
								})
							})
						})] }), mostOrderedProducts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border/60 pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "font-display text-sm font-bold text-foreground mb-3",
								children: "Most Ordered Products (Units)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "h-40 w-full flex items-center justify-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
										data: mostOrderedProducts,
										cx: "50%",
										cy: "50%",
										innerRadius: 50,
										outerRadius: 70,
										paddingAngle: 3,
										dataKey: "value",
										children: mostOrderedProducts.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: COLORS[index % COLORS.length] }, `cell-${index}`))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {})] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-col gap-1.5 justify-center max-w-[120px] text-xs",
									children: mostOrderedProducts.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 truncate",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-2 w-2 rounded-full shrink-0",
											style: { backgroundColor: COLORS[idx % COLORS.length] }
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate text-[10px] text-muted-foreground font-medium",
											title: item.name,
											children: item.name
										})]
									}, item.name))
								})]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: "Latest Dairy Products"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/company/products",
						className: "text-xs font-semibold text-primary hover:underline",
						children: "View all products"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
					children: productsList.slice(0, 4).map((p) => {
						const defaultVariant = p.variants[0];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border bg-card p-4 shadow-soft hover:shadow-md transition-all flex flex-col justify-between",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "aspect-square rounded-xl bg-secondary/30 flex items-center justify-center p-3 mb-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: p.image,
										alt: p.name,
										className: "max-h-full object-contain"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold text-sm text-foreground truncate",
									children: p.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-0.5",
									children: [
										"Price: ₹",
										defaultVariant.price,
										" / ",
										defaultVariant.qty
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => handleAddToCart(p),
									className: "w-full mt-3 rounded-full text-xs h-9 bg-primary hover:bg-primary-glow text-white font-semibold cursor-pointer",
									children: "Add to Cart"
								})
							]
						}, p.id);
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-card p-6 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold text-foreground",
							children: "Recent Orders"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/company/orders",
							className: "text-xs font-semibold text-primary hover:underline",
							children: "View all orders"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/60 text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "pb-3",
										children: "Order Number"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "pb-3",
										children: "Date"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "pb-3",
										children: "Amount"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "pb-3",
										children: "Status"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "pb-3",
										children: "Payment"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-border/40",
								children: myOrders.slice(0, 5).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-secondary/10 transition-colors",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 font-bold",
											children: o.number
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 text-muted-foreground",
											children: o.orderedAt
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-3.5 font-semibold text-primary",
											children: ["₹", o.amount.toLocaleString()]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: o.status })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												className: o.payment === "paid" ? "bg-success/15 text-success border border-success/20 font-semibold" : "bg-muted text-muted-foreground font-semibold",
												children: o.payment
											})
										})
									]
								}, o.id))
							})]
						})
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: showAdminContact,
			onOpenChange: setShowAdminContact,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "rounded-3xl p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "text-xl font-bold text-primary",
						children: "Contact Admin Support"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-sm",
						children: "Connect with our operational support desk regarding shipping schedules or invoice clearances."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 my-4 text-sm text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-secondary/40 p-4 rounded-2xl border border-border/60 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold text-muted-foreground uppercase",
									children: "Support Hotline"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-primary mt-0.5",
									children: "+91 98765 43210"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold text-muted-foreground uppercase",
									children: "Operational Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-primary mt-0.5",
									children: "ops@milkyman.in"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold text-muted-foreground uppercase",
									children: "Office Hours"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-foreground mt-0.5",
									children: "Mon - Sat: 5:00 AM to 6:00 PM"
								})] })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground italic",
							children: "*Daily deliveries depart between 5:30 AM and 8:00 AM. For urgent dispatch redirections, please contact your assigned delivery agent directly."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						className: "w-full rounded-full bg-primary hover:bg-primary-glow text-white",
						onClick: () => setShowAdminContact(false),
						children: "Got it"
					}) })
				]
			})
		})]
	});
}
//#endregion
export { CompanyDashboard as component };
