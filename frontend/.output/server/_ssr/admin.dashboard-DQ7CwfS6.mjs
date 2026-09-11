import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { $ as Clock, D as Package, K as FolderTree, P as LogOut, V as IndianRupee, it as CircleCheck, n as Wallet, p as ShoppingBag, q as FileText, r as Users, s as Truck, ut as Building2 } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { n as StatCard, r as adminNav, t as AppShell } from "./navigation-DcEedetc.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { t as api } from "./api-client-CFpYEarF.mjs";
import { a as products, n as companies, t as categories } from "./mock-data-CcjEcpeo.mjs";
import { t as InvoiceModal } from "./invoice-modal-BWtAz0zp.mjs";
import { a as YAxis, c as Line, i as LineChart, l as CartesianGrid, m as Tooltip, o as XAxis, p as ResponsiveContainer, r as BarChart, u as Bar } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.dashboard-DQ7CwfS6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminDashboard() {
	const [companiesList, setCompaniesList] = (0, import_react.useState)([]);
	const [categoriesList, setCategoriesList] = (0, import_react.useState)([]);
	const [productsList, setProductsList] = (0, import_react.useState)([]);
	const [ordersList, setOrdersList] = (0, import_react.useState)([]);
	const [selectedInvoiceOrder, setSelectedInvoiceOrder] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const refreshData = async () => {
			await api.seedInitialDataIfEmpty(categories, products);
			const cats = await api.getCategories();
			setCategoriesList(cats);
			const prods = await api.getProducts();
			setProductsList(prods);
			const ords = await api.getOrders();
			setOrdersList(ords);
			const savedCompanies = localStorage.getItem("mm_companies");
			setCompaniesList(savedCompanies ? JSON.parse(savedCompanies) : companies);
		};
		refreshData();
	}, []);
	const totalCompanies = companiesList.length;
	const pendingCompanies = companiesList.filter((c) => c.status === "pending").length;
	const activeCompanies = companiesList.filter((c) => c.status === "approved").length;
	const categoriesCount = categoriesList.length;
	const productsCount = productsList.length;
	const ordersCount = ordersList.length;
	const deliveredOrdersCount = ordersList.filter((o) => o.status === "delivered").length;
	const paidOrdersCount = ordersList.filter((o) => o.payment === "paid").length;
	const s = {
		totalCompanies,
		pendingCompanies,
		activeCompanies,
		categories: categoriesCount,
		products: productsCount,
		orders: ordersCount,
		deliveredOrders: deliveredOrdersCount,
		revenue: ordersList.filter((o) => o.payment === "paid").reduce((s, o) => s + o.amount, 0),
		paidOrders: paidOrdersCount
	};
	const daysOfWeek = [
		"Mon",
		"Tue",
		"Wed",
		"Thu",
		"Fri",
		"Sat",
		"Sun"
	];
	const salesTrendMap = {};
	daysOfWeek.forEach((d) => salesTrendMap[d] = 0);
	ordersList.forEach((o) => {
		if (o.orderedAt) {
			const dayIdx = new Date(o.orderedAt).getDay();
			const dayName = daysOfWeek[dayIdx === 0 ? 6 : dayIdx - 1];
			const totalQty = o.items ? o.items.reduce((acc, item) => acc + item.qty, 0) : 0;
			salesTrendMap[dayName] += totalQty;
		}
	});
	const salesTrendData = daysOfWeek.map((day) => ({
		day,
		sales: salesTrendMap[day]
	}));
	const monthsList = [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec"
	];
	const revenueTrendMap = {};
	monthsList.forEach((m) => revenueTrendMap[m] = 0);
	ordersList.forEach((o) => {
		if (o.orderedAt && o.payment === "paid") {
			const date = new Date(o.orderedAt);
			const monthName = monthsList[date.getMonth()];
			revenueTrendMap[monthName] += o.amount;
		}
	});
	const revenueTrendData = monthsList.map((month) => ({
		month,
		revenue: revenueTrendMap[month]
	}));
	const productSalesMap = {};
	ordersList.forEach((o) => {
		if (o.items) o.items.forEach((item) => {
			productSalesMap[item.productName] = (productSalesMap[item.productName] || 0) + item.qty;
		});
	});
	let topSellingProducts = Object.entries(productSalesMap).map(([name, sold]) => ({
		name,
		sold
	}));
	topSellingProducts.sort((a, b) => b.sold - a.sold);
	if (topSellingProducts.length === 0) topSellingProducts = [
		{
			name: "Full Cream Milk",
			sold: 0
		},
		{
			name: "Toned Milk",
			sold: 0
		},
		{
			name: "Pure Cow Ghee",
			sold: 0
		},
		{
			name: "Fresh Paneer",
			sold: 0
		},
		{
			name: "Thick Curd",
			sold: 0
		}
	];
	else topSellingProducts = topSellingProducts.slice(0, 5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "admin",
		navItems: adminNav,
		title: "Dashboard",
		breadcrumbs: [{
			label: "Admin",
			to: "/admin/dashboard"
		}, { label: "Dashboard" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Total Companies",
						value: s.totalCompanies,
						icon: Building2
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Pending",
						value: s.pendingCompanies,
						icon: Clock,
						tone: "warning"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Active",
						value: s.activeCompanies,
						icon: CircleCheck,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Categories",
						value: s.categories,
						icon: FolderTree,
						tone: "info"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Products",
						value: s.products,
						icon: Package
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Orders",
						value: s.orders,
						icon: ShoppingBag,
						tone: "info"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Delivered",
						value: s.deliveredOrders,
						icon: Truck,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Revenue",
						value: `₹${(s.revenue / 1e3).toFixed(1)}k`,
						icon: IndianRupee,
						tone: "primary",
						hint: `${s.paidOrders} paid orders`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-6 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-card p-5 shadow-soft lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold",
							children: "Sales this week"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Daily orders trend"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							className: "bg-primary/10 text-primary hover:bg-primary/10",
							children: "Weekly"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: 260,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: salesTrendData,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									vertical: false,
									stroke: "hsl(var(--border))"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "day",
									stroke: "hsl(var(--muted-foreground))",
									fontSize: 12
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									stroke: "hsl(var(--muted-foreground))",
									fontSize: 12
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
									borderRadius: 12,
									border: "1px solid hsl(var(--border))"
								} }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "sales",
									fill: "var(--color-primary)",
									radius: [
										8,
										8,
										0,
										0
									]
								})
							]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-card p-5 shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold",
							children: "Revenue trend"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Last 6 months"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: 220,
							className: "mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
								data: revenueTrendData,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "month",
										stroke: "hsl(var(--muted-foreground))",
										fontSize: 12
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
										borderRadius: 12,
										border: "1px solid hsl(var(--border))"
									} }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										type: "monotone",
										dataKey: "revenue",
										stroke: "var(--color-primary)",
										strokeWidth: 3,
										dot: { r: 4 }
									})
								]
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-6 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-card p-5 shadow-soft lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-4 font-display text-lg font-bold",
						children: "Latest orders"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Order" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Company" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Amount" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Payment" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Invoice"
						})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: ordersList.slice(0, 5).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-semibold",
							children: o.number
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: o.companyName }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: ["₹", o.amount.toLocaleString()] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: o.status }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: o.payment === "paid" ? "default" : "secondary",
							className: o.payment === "paid" ? "bg-success text-success-foreground" : "",
							children: o.payment
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								className: "h-8 border-emerald-500/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 gap-1 text-xs font-semibold",
								onClick: () => setSelectedInvoiceOrder(o),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5" }), " Invoice"]
							})
						})
					] }, o.id)) })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-card p-5 shadow-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold",
								children: "Recent registrations"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-3",
							children: companiesList.slice(0, 4).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold",
									children: c.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: c.location
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompanyStatusBadge, { status: c.status })]
							}, c.id))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-card p-5 shadow-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-bold",
								children: "Top selling"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2",
							children: topSellingProducts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: p.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground",
									children: [p.sold, " units"]
								})]
							}, p.name))
						})]
					})]
				})]
			}),
			selectedInvoiceOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceModal, {
				order: selectedInvoiceOrder,
				company: companiesList.find((c) => c.id === selectedInvoiceOrder.companyId),
				onClose: () => setSelectedInvoiceOrder(null)
			})
		]
	});
}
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
export { CompanyStatusBadge, LogOut, StatusBadge, AdminDashboard as component };
