import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { it as CircleCheck, l as Trash2, mt as ArrowLeft, p as ShoppingBag } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as companyNav, t as AppShell } from "./navigation-DcEedetc.mjs";
import { t as api } from "./api-client-CFpYEarF.mjs";
import { i as orders } from "./mock-data-CcjEcpeo.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-CwLzEEob.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/company.cart-CIkEcWUW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CompanyCartPage() {
	const navigate = useNavigate();
	const [cartItems, setCartItems] = (0, import_react.useState)([]);
	const [showConfirmModal, setShowConfirmModal] = (0, import_react.useState)(false);
	const [orderComplete, setOrderComplete] = (0, import_react.useState)(false);
	const [newOrderNum, setNewOrderNum] = (0, import_react.useState)("");
	const [gstRate, setGstRate] = (0, import_react.useState)(5);
	const [deliveryChargeSetting, setDeliveryChargeSetting] = (0, import_react.useState)(150);
	const [freeDeliveryThreshold, setFreeDeliveryThreshold] = (0, import_react.useState)(2e3);
	(0, import_react.useEffect)(() => {
		const savedCart = localStorage.getItem("mm_cart");
		if (savedCart) setCartItems(JSON.parse(savedCart));
		const savedSettings = localStorage.getItem("mm_settings");
		if (savedSettings) {
			const data = JSON.parse(savedSettings);
			if (data.gstRate) setGstRate(parseFloat(data.gstRate));
			if (data.deliveryCharge) setDeliveryChargeSetting(parseFloat(data.deliveryCharge));
			if (data.freeDeliveryThreshold) setFreeDeliveryThreshold(parseFloat(data.freeDeliveryThreshold));
		}
	}, []);
	const updateCart = (newItems) => {
		setCartItems(newItems);
		localStorage.setItem("mm_cart", JSON.stringify(newItems));
	};
	const handleQtyChange = (cartId, change) => {
		const updated = cartItems.map((item) => {
			if (item.cartId === cartId) {
				const newQty = Math.max(1, item.qty + change);
				return {
					...item,
					qty: newQty
				};
			}
			return item;
		});
		updateCart(updated);
	};
	const handleRemove = (cartId) => {
		const updated = cartItems.filter((item) => item.cartId !== cartId);
		updateCart(updated);
		toast.success("Item removed from cart");
	};
	const handleClear = () => {
		updateCart([]);
		toast.success("Cart cleared");
	};
	const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
	const gst = Math.round(subtotal * (gstRate / 100));
	const deliveryCharges = subtotal > 0 ? subtotal >= freeDeliveryThreshold ? 0 : deliveryChargeSetting : 0;
	const grandTotal = subtotal + gst + deliveryCharges;
	const handlePlaceOrder = async () => {
		if (cartItems.length === 0) return;
		const savedOrdersRaw = localStorage.getItem("mm_orders");
		const orderNumber = `MM-${1e3 + (savedOrdersRaw ? JSON.parse(savedOrdersRaw) : orders).length + 1}`;
		const userRaw = localStorage.getItem("mm_user");
		const user = userRaw ? JSON.parse(userRaw) : {
			name: "FreshMart Retail",
			companyId: "c1"
		};
		const newOrder = {
			id: `o_${Date.now()}`,
			number: orderNumber,
			companyId: user.companyId || "c1",
			companyName: user.name || "FreshMart Retail",
			items: cartItems.map((item) => ({
				productId: item.id,
				productName: `${item.name} (${item.variant})`,
				qty: item.qty,
				price: item.price
			})),
			amount: grandTotal,
			orderedAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
			status: "pending",
			payment: "unpaid"
		};
		await api.createOrder(newOrder);
		const savedNotifsRaw = localStorage.getItem("mm_notifications");
		const notifs = savedNotifsRaw ? JSON.parse(savedNotifsRaw) : [];
		const newNotif = {
			id: `n_${Date.now()}`,
			title: "Order Placed Successfully",
			message: `Your new order ${orderNumber} totaling ₹${grandTotal.toLocaleString()} has been placed and is pending review.`,
			type: "success",
			read: false,
			createdAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
		};
		localStorage.setItem("mm_notifications", JSON.stringify([newNotif, ...notifs]));
		updateCart([]);
		setNewOrderNum(orderNumber);
		setShowConfirmModal(false);
		setOrderComplete(true);
		toast.success(`Order ${orderNumber} placed successfully!`);
	};
	if (orderComplete) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "company",
		navItems: companyNav,
		title: "Order Placed",
		breadcrumbs: [
			{
				label: "Home",
				to: "/company/dashboard"
			},
			{
				label: "Cart",
				to: "/company/cart"
			},
			{ label: "Success" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md mx-auto mt-12 text-center rounded-3xl border border-border bg-card p-8 shadow-soft",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success mx-auto mb-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-10 w-10" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl font-bold text-foreground",
					children: "Order Placed Successfully!"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-muted-foreground text-sm mt-2",
					children: [
						"Your order number is ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-primary",
							children: newOrderNum
						}),
						". You can track this order's processing and delivery status in your orders panel."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => navigate({ to: "/company/orders" }),
						className: "rounded-full bg-primary hover:bg-primary-glow text-white font-semibold w-full h-11",
						children: "Track Deliveries"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => navigate({ to: "/company/products" }),
						className: "rounded-full border-border text-foreground hover:bg-secondary w-full h-11",
						children: "Continue Shopping"
					})]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "company",
		navItems: companyNav,
		title: "Shopping Cart",
		breadcrumbs: [{
			label: "Home",
			to: "/company/dashboard"
		}, { label: "Cart" }],
		children: [cartItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-lg mx-auto text-center rounded-3xl border border-dashed border-border p-12 bg-card shadow-soft",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-14 w-14 items-center justify-center rounded-full bg-secondary/60 text-muted-foreground mx-auto mb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-6 w-6" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-semibold text-lg",
					children: "Your cart is empty"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground mt-1 max-w-xs mx-auto",
					children: "You haven't added any products to your order yet. Start browsing fresh dairy essentials."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => navigate({ to: "/company/products" }),
					className: "mt-6 rounded-full bg-primary hover:bg-primary-glow text-white px-6 h-11",
					children: "Browse Products"
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-8 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-2 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm text-muted-foreground font-semibold",
							children: [cartItems.reduce((acc, item) => acc + item.qty, 0), " items in your cart"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: handleClear,
							className: "text-destructive hover:bg-destructive/10 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4 mr-1.5" }), "Clear Cart"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border border-border bg-card overflow-hidden shadow-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-sm text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "bg-secondary/40 text-xs font-bold uppercase tracking-wider text-muted-foreground border-b border-border",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-4",
											children: "Product"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-4",
											children: "Quantity Option"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-4 text-center",
											children: "Qty"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-4 text-right",
											children: "Price"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-4 text-right",
											children: "Total"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-4 text-center",
											children: "Action"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-border/60",
									children: cartItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-secondary/20 transition-colors",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-6 py-4",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "h-12 w-12 rounded-xl bg-secondary/30 flex items-center justify-center p-2 shrink-0",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: item.image,
															alt: item.name,
															className: "max-h-full object-contain"
														})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-semibold text-foreground leading-tight",
														children: item.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] text-muted-foreground uppercase font-semibold mt-0.5",
														children: item.category
													})] })]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-6 py-4 font-medium text-muted-foreground",
												children: item.variant
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-6 py-4",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															variant: "outline",
															size: "icon",
															className: "h-8 w-8 rounded-full",
															onClick: () => handleQtyChange(item.cartId, -1),
															children: "-"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-bold w-6 text-center",
															children: item.qty
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															variant: "outline",
															size: "icon",
															className: "h-8 w-8 rounded-full",
															onClick: () => handleQtyChange(item.cartId, 1),
															children: "+"
														})
													]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-6 py-4 text-right font-medium text-muted-foreground",
												children: ["₹", item.price]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-6 py-4 text-right font-bold text-primary",
												children: ["₹", (item.price * item.qty).toLocaleString()]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-6 py-4 text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													onClick: () => handleRemove(item.cartId),
													className: "text-destructive hover:text-red-600 p-1.5 rounded-full hover:bg-destructive/10 transition-colors cursor-pointer",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
												})
											})
										]
									}, item.cartId))
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/company/products",
						className: "inline-flex items-center text-xs font-semibold text-primary hover:underline gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), "Continue Shopping"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl border border-border bg-card p-6 shadow-soft sticky top-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground mb-4",
						children: "Order Summary"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 text-sm pb-4 border-b border-border/60",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Subtotal"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold",
									children: ["₹", subtotal.toLocaleString()]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground",
									children: [
										"GST (",
										gstRate,
										"% tax)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold",
									children: ["₹", gst.toLocaleString()]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Delivery Charges"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: deliveryCharges === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-success",
										children: "Free Delivery"
									}) : `₹${deliveryCharges}`
								})]
							}),
							deliveryCharges > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] text-warning bg-warning/10 p-2 rounded-lg mt-1",
								children: [
									"Add products worth ₹",
									(freeDeliveryThreshold - subtotal).toLocaleString(),
									" more for free shipping!"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between items-center py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-base font-bold text-foreground",
							children: "Grand Total"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-display text-xl font-extrabold text-primary",
							children: ["₹", grandTotal.toLocaleString()]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setShowConfirmModal(true),
						className: "w-full rounded-full bg-primary hover:bg-primary-glow text-white font-semibold h-11 mt-2 cursor-pointer",
						children: "Place Order"
					})
				]
			}) })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: showConfirmModal,
			onOpenChange: setShowConfirmModal,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "rounded-3xl p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "text-xl font-bold text-primary",
						children: "Confirm Placement of Order"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-sm",
						children: "Please review your cart summary and click confirm to submit this order to the distributor."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 my-4 bg-secondary/30 p-4 rounded-2xl border border-border/40 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground border-b border-border/60 pb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Item" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total Price" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2 max-h-36 overflow-y-auto",
								children: cartItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-muted-foreground",
										children: [
											item.name,
											" (",
											item.variant,
											") x ",
											item.qty
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold",
										children: ["₹", (item.price * item.qty).toLocaleString()]
									})]
								}, item.cartId))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-t border-border/60 pt-2 flex justify-between font-bold text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Grand Total (incl. GST)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", grandTotal.toLocaleString()] })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
						className: "gap-2 sm:gap-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							className: "rounded-full flex-1",
							onClick: () => setShowConfirmModal(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							className: "rounded-full bg-primary hover:bg-primary-glow text-white flex-1",
							onClick: handlePlaceOrder,
							children: "Confirm & Place"
						})]
					})
				]
			})
		})]
	});
}
//#endregion
export { CompanyCartPage as component };
