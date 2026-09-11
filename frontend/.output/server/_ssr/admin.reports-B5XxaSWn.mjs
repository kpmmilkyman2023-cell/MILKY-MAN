import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { D as Package, X as Download, Z as DollarSign, c as TrendingUp, ct as Calendar } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { r as adminNav, t as AppShell } from "./navigation-DcEedetc.mjs";
import { t as api } from "./api-client-CFpYEarF.mjs";
import { a as YAxis, c as Line, i as LineChart, l as CartesianGrid, m as Tooltip, o as XAxis, p as ResponsiveContainer, r as BarChart, u as Bar } from "../_libs/recharts+[...].mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.reports-B5XxaSWn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminReports() {
	const [timeframe, setTimeframe] = (0, import_react.useState)("weekly");
	const [ordersList, setOrdersList] = (0, import_react.useState)([]);
	const [startDate, setStartDate] = (0, import_react.useState)("");
	const [endDate, setEndDate] = (0, import_react.useState)("");
	const refreshData = async () => {
		const data = await api.getOrders();
		setOrdersList(data);
	};
	(0, import_react.useEffect)(() => {
		refreshData();
	}, []);
	const getDynamicData = () => {
		const filteredOrders = ordersList.filter((o) => {
			if (!o.orderedAt) return true;
			const dateStr = o.orderedAt.split("T")[0];
			if (startDate && dateStr < startDate) return false;
			if (endDate && dateStr > endDate) return false;
			return true;
		});
		if (timeframe === "weekly") {
			const days = [
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat",
				"Sun"
			];
			const salesMap = {};
			const revenueMap = {};
			days.forEach((d) => {
				salesMap[d] = 0;
				revenueMap[d] = 0;
			});
			filteredOrders.forEach((o) => {
				const dayIdx = new Date(o.orderedAt).getDay();
				const dayName = days[dayIdx === 0 ? 6 : dayIdx - 1];
				const totalQty = o.items ? o.items.reduce((acc, item) => acc + item.qty, 0) : 0;
				salesMap[dayName] = (salesMap[dayName] || 0) + totalQty;
				revenueMap[dayName] = (revenueMap[dayName] || 0) + o.amount;
			});
			return {
				sales: days.map((d) => ({
					label: d,
					sales: salesMap[d] || 0
				})),
				revenue: days.map((d) => ({
					label: d,
					revenue: revenueMap[d] || 0
				}))
			};
		} else if (timeframe === "monthly") {
			const weeks = [
				"Week 1",
				"Week 2",
				"Week 3",
				"Week 4"
			];
			const salesMap = {};
			const revenueMap = {};
			weeks.forEach((w) => {
				salesMap[w] = 0;
				revenueMap[w] = 0;
			});
			filteredOrders.forEach((o) => {
				const dayOfMonth = new Date(o.orderedAt).getDate();
				let weekName = "Week 1";
				if (dayOfMonth > 7 && dayOfMonth <= 14) weekName = "Week 2";
				else if (dayOfMonth > 14 && dayOfMonth <= 21) weekName = "Week 3";
				else if (dayOfMonth > 21) weekName = "Week 4";
				const totalQty = o.items ? o.items.reduce((acc, item) => acc + item.qty, 0) : 0;
				salesMap[weekName] = (salesMap[weekName] || 0) + totalQty;
				revenueMap[weekName] = (revenueMap[weekName] || 0) + o.amount;
			});
			return {
				sales: weeks.map((w) => ({
					label: w,
					sales: salesMap[w] || 0
				})),
				revenue: weeks.map((w) => ({
					label: w,
					revenue: revenueMap[w] || 0
				}))
			};
		} else {
			const months = [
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
			const salesMap = {};
			const revenueMap = {};
			months.forEach((m) => {
				salesMap[m] = 0;
				revenueMap[m] = 0;
			});
			filteredOrders.forEach((o) => {
				const date = new Date(o.orderedAt);
				const monthName = months[date.getMonth()];
				const totalQty = o.items ? o.items.reduce((acc, item) => acc + item.qty, 0) : 0;
				salesMap[monthName] = (salesMap[monthName] || 0) + totalQty;
				revenueMap[monthName] = (revenueMap[monthName] || 0) + o.amount;
			});
			return {
				sales: months.map((m) => ({
					label: m,
					sales: salesMap[m] || 0
				})),
				revenue: months.map((m) => ({
					label: m,
					revenue: revenueMap[m] || 0
				}))
			};
		}
	};
	const getTopProducts = () => {
		const counts = {};
		ordersList.filter((o) => {
			if (!o.orderedAt) return true;
			const dateStr = o.orderedAt.split("T")[0];
			if (startDate && dateStr < startDate) return false;
			if (endDate && dateStr > endDate) return false;
			return true;
		}).forEach((o) => {
			if (o.items) o.items.forEach((i) => {
				counts[i.productName] = (counts[i.productName] || 0) + i.qty;
			});
		});
		const list = Object.entries(counts).map(([name, sold]) => ({
			name,
			sold
		}));
		list.sort((a, b) => b.sold - a.sold);
		if (list.length === 0) return [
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
		return list.slice(0, 5);
	};
	const currentData = getDynamicData();
	const currentTopProducts = getTopProducts();
	const handleDownload = () => {
		const filteredOrders = ordersList.filter((o) => {
			if (!o.orderedAt) return true;
			const dateStr = o.orderedAt.split("T")[0];
			if (startDate && dateStr < startDate) return false;
			if (endDate && dateStr > endDate) return false;
			return true;
		});
		let csvContent = "data:text/csv;charset=utf-8,";
		csvContent += "Order Number,Date,Company,Total Items Count,Amount (INR),Status,Payment\n";
		filteredOrders.forEach((o) => {
			const itemsCount = o.items ? o.items.reduce((acc, item) => acc + item.qty, 0) : 0;
			const row = `"${o.number}","${o.orderedAt}","${o.companyName || "Company"}",${itemsCount},${o.amount},"${o.status}","${o.payment}"`;
			csvContent += row + "\n";
		});
		const encodedUri = encodeURI(csvContent);
		const link = document.createElement("a");
		link.setAttribute("href", encodedUri);
		link.setAttribute("download", `milky_man_report_${startDate || "start"}_to_${endDate || "end"}.csv`);
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "admin",
		navItems: adminNav,
		title: "Reports & Analytics",
		breadcrumbs: [{
			label: "Admin",
			to: "/admin/dashboard"
		}, { label: "Reports" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 md:grid-cols-4 bg-card p-5 rounded-2xl border border-border shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Timeframe Preset" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex rounded-lg bg-secondary/50 p-1",
								children: [
									"weekly",
									"monthly",
									"yearly"
								].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setTimeframe(t),
									className: `flex-1 rounded-md py-1.5 text-xs font-semibold uppercase transition-all ${timeframe === t ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
									children: t
								}, t))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "start",
								children: "Start Date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "start",
									type: "date",
									value: startDate,
									onChange: (e) => {
										setStartDate(e.target.value);
										setTimeframe("custom");
									},
									className: "pl-9 rounded-xl"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "end",
								children: "End Date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "end",
									type: "date",
									value: endDate,
									onChange: (e) => {
										setEndDate(e.target.value);
										setTimeframe("custom");
									},
									className: "pl-9 rounded-xl"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: handleDownload,
								className: "w-full bg-primary hover:bg-primary/95 text-white gap-2 rounded-xl h-10 shadow-soft",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Download CSV Report"]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-card p-6 shadow-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-lg font-bold flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-5 w-5 text-primary" }), "Sales Volume (Units)"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Dynamic unit sales trend"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								className: "bg-primary/10 text-primary capitalize",
								children: timeframe
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: 260,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: currentData.sales,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										vertical: false,
										stroke: "hsl(var(--border))"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "label",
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
						className: "rounded-2xl border border-border bg-card p-6 shadow-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-lg font-bold flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "h-5 w-5 text-primary" }), "Revenue Generated"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Total revenue in INR"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								className: "bg-primary/10 text-primary capitalize",
								children: timeframe
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: 260,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
								data: currentData.revenue,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										vertical: false,
										stroke: "hsl(var(--border))"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "label",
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
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										type: "monotone",
										dataKey: "revenue",
										stroke: "var(--color-primary)",
										strokeWidth: 3,
										dot: { r: 5 }
									})
								]
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-card p-6 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-lg font-bold flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-5 w-5 text-primary" }), "Top Selling Products"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Total unit sales ranking"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-5",
						children: currentTopProducts.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-secondary/20 p-5 rounded-2xl border border-border text-center space-y-2 hover:shadow-soft transition-shadow",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-primary font-bold text-sm",
									children: ["#", idx + 1]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold text-sm line-clamp-1",
									children: p.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-2xl font-bold text-primary",
									children: p.sold.toLocaleString()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "units sold"
								})
							]
						}, p.name))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-card p-6 shadow-soft space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-bold text-foreground",
								children: "Contact Form Messages"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Submissions from Contact Us page"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
								variant: "outline",
								className: "text-xs font-semibold",
								children: [(() => {
									const saved = localStorage.getItem("mm_contact_messages");
									return saved ? JSON.parse(saved).length : 1;
								})(), " Messages"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3 max-h-64 overflow-y-auto divide-y divide-border/60",
							children: (() => {
								const saved = localStorage.getItem("mm_contact_messages");
								return (saved ? JSON.parse(saved) : [{
									id: "m1",
									name: "Suresh Kumar",
									email: "suresh@gmail.com",
									message: "Interested in bulk milk delivery for my restaurant.",
									submittedAt: "2026-09-11"
								}]).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 text-xs space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between font-bold text-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											m.name,
											" (",
											m.email,
											")"
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-muted-foreground",
											children: m.submittedAt
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-muted-foreground italic",
										children: [
											"\"",
											m.message,
											"\""
										]
									})]
								}, m.id));
							})()
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-card p-6 shadow-soft space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-bold text-foreground",
								children: "Distributor Partner Applications"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Submissions from Be a Distributor page"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
								variant: "outline",
								className: "text-xs font-semibold",
								children: [(() => {
									const saved = localStorage.getItem("mm_distributor_applications");
									return saved ? JSON.parse(saved).length : 1;
								})(), " Applications"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3 max-h-64 overflow-y-auto divide-y divide-border/60",
							children: (() => {
								const saved = localStorage.getItem("mm_distributor_applications");
								return (saved ? JSON.parse(saved) : [{
									id: "d1",
									name: "Ramesh Patel",
									shopName: "Patel Dairy & Provisions",
									phone: "9876543210",
									email: "ramesh@pateldairy.in",
									location: "Kancheepuram, TN",
									submittedAt: "2026-09-11"
								}]).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 text-xs space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between font-bold text-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											a.name,
											" — ",
											a.shopName || "Provisions Store"
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-muted-foreground",
											children: a.submittedAt
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-muted-foreground",
										children: [
											"Location: ",
											a.location,
											" | Phone: ",
											a.phone,
											" | Email: ",
											a.email || "N/A"
										]
									})]
								}, a.id));
							})()
						})]
					})]
				})
			]
		})
	});
}
//#endregion
export { AdminReports as component };
