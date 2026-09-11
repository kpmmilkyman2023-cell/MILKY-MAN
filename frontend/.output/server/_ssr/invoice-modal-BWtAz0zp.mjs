import "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var milky_man_badge_default = "/assets/milky-man-badge-CIJLQg4Z.png";
function InvoiceModal({ order, company, onClose }) {
	if (!order) return null;
	const savedSettingsRaw = localStorage.getItem("mm_settings");
	const settings = savedSettingsRaw ? JSON.parse(savedSettingsRaw) : {};
	const gstRate = settings.gstRate ? parseFloat(settings.gstRate) : 5;
	const items = order.items || [];
	const itemsSubtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
	const taxAmount = Math.round(itemsSubtotal * (gstRate / 100));
	const deliveryCharge = order.amount > itemsSubtotal + taxAmount ? order.amount - (itemsSubtotal + taxAmount) : 0;
	const grandTotal = order.amount || itemsSubtotal + taxAmount + deliveryCharge;
	const totalQty = items.reduce((acc, item) => acc + item.qty, 0);
	const handlePrint = () => {
		window.print();
	};
	const isPaid = order.payment === "paid";
	const handleWhatsAppShare = () => {
		const text = encodeURIComponent(`*TAX INVOICE - MILKY MAN*\nInvoice No: ${order?.number}\nCustomer: ${company?.name || order?.companyName}\nDate: ${order?.orderedAt || (/* @__PURE__ */ new Date()).toISOString().split("T")[0]}\nTotal Amount: ₹${grandTotal.toLocaleString()}\nPayment Status: ${isPaid ? "PAID" : "UNPAID"}\n\nThank you for doing business with Milky Man!`);
		window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-2 sm:p-4 backdrop-blur-sm overflow-y-auto print:p-0 print:bg-white print:static print:block",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-white text-black shadow-2xl overflow-hidden my-auto print:shadow-none print:m-0 print:w-full print:max-w-none print:max-h-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between bg-slate-900 px-4 py-2.5 text-white shrink-0 print:hidden gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold text-xs sm:text-sm tracking-wide",
						children: "Tax Invoice Preview"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-semibold ${isPaid ? "bg-emerald-500 text-white" : "bg-amber-500 text-slate-950"}`,
						children: isPaid ? "PAID" : "UNPAID"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleWhatsAppShare,
							className: "flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1 text-xs font-bold text-white transition hover:bg-emerald-600",
							title: "Share invoice summary on WhatsApp",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								className: "h-4 w-4 fill-current",
								viewBox: "0 0 24 24",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.977 14.07 1.947 12.009 1.947c-5.437 0-9.863 4.373-9.866 9.801 0 1.708.47 3.376 1.359 4.847l-.992 3.627 3.738-.971zm11.387-5.24c-.27-.135-1.602-.79-1.85-.88-.25-.09-.43-.135-.61.135-.18.27-.7 1-.857 1.17-.157.18-.315.2-.585.065-.27-.136-1.14-.42-2.172-1.342-.803-.715-1.343-1.6-1.5-1.87-.157-.27-.017-.417.118-.552.12-.123.27-.315.405-.47.135-.158.18-.27.27-.45.09-.18.044-.338-.022-.472-.068-.135-.61-1.472-.837-2.013-.22-.53-.443-.457-.61-.466-.156-.008-.336-.01-.516-.01s-.472.067-.72.336c-.246.27-.942.922-.942 2.251 0 1.33.967 2.614 1.101 2.8 1.34 1.77 3.1 2.7 4.75 3.32.9.34 1.7.3 2.33.2.7-.1 2.15-.88 2.45-1.73.3-.85.3-1.58.2-1.73-.1-.15-.3-.24-.57-.375z" })
							}), "WhatsApp"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handlePrint,
							className: "flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1 text-xs font-bold text-white transition hover:bg-emerald-600",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								className: "h-4 w-4",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									strokeWidth: 2,
									d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
								})
							}), "Download / Print PDF"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onClose,
							className: "rounded-lg bg-slate-800 p-1 text-slate-300 transition hover:bg-slate-700 hover:text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								className: "h-5 w-5",
								fill: "none",
								viewBox: "0 0 24 24",
								stroke: "currentColor",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									strokeLinecap: "round",
									strokeLinejoin: "round",
									strokeWidth: 2,
									d: "M6 18L18 6M6 6l12 12"
								})
							})
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-6 font-sans leading-snug text-slate-900 bg-white relative overflow-y-auto flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mb-6 flex flex-col sm:flex-row justify-between items-start border-b pb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-20 w-20 rounded-full bg-emerald-600 p-0.5 flex items-center justify-center shadow-md overflow-hidden shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: milky_man_badge_default,
									alt: "Milky Man Logo",
									className: "h-full w-full object-cover rounded-full bg-white"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-2xl font-black tracking-tight text-emerald-600 uppercase",
									children: settings.storeName || "MILKY MAN AGENCIES"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 font-medium",
									children: "STREET: 157, MANGULA VINAYAGAR STREET"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 font-medium",
									children: "VILLAGE: KILAMBI, DISTRICT: KANCHEEPURAM, TAMIL NADU"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 font-medium",
									children: "PIN CODE: 631 551"
								})
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 sm:mt-0 text-left sm:text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-extrabold text-emerald-600 tracking-wider uppercase mb-1",
								children: "TAX INVOICE"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs space-y-1 font-semibold text-slate-800",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500",
											children: "C.NAME :"
										}),
										" ",
										company?.owner || order?.companyName || "CUSTOMER"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500",
											children: "DATE :"
										}),
										" ",
										order?.orderedAt || (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500",
											children: "INVOICE NO :"
										}),
										" ",
										order?.number?.replace("MM-", "") || "01"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-500",
										children: "GST NO :"
									}), " 33HBDPD8539N1ZB"] })
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200 flex justify-between items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1",
								children: "BILL TO:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-extrabold text-base text-slate-900",
								children: company?.name || order?.companyName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-slate-600",
								children: company?.location || "Kancheepuram, Tamil Nadu"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-medium text-slate-600",
								children: ["Email: ", company?.email || "customer@milkyman.in"]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1",
								children: "PAYMENT STATUS:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `inline-block px-3 py-1 rounded-md font-black text-sm uppercase tracking-wider ${isPaid ? "bg-emerald-100 text-emerald-700 border border-emerald-300" : "bg-amber-100 text-amber-700 border border-amber-300"}`,
								children: isPaid ? "PAID" : "UNPAID"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-6 overflow-hidden rounded-lg border-2 border-slate-900",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-xs font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-slate-100 border-b-2 border-slate-900 text-slate-900 font-extrabold uppercase",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 border-r border-slate-900 text-center w-12",
										children: "#"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-4 border-r border-slate-900",
										children: "DESCRIPTION"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 border-r border-slate-900 text-center w-24",
										children: "HSN CODE"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 border-r border-slate-900 text-center w-20",
										children: "QUANTITY"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 border-r border-slate-900 text-right w-24",
										children: "RATE"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 border-r border-slate-900 text-right w-24",
										children: "SGST/CGST"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-4 text-right w-28",
										children: "AMOUNT"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
								className: "divide-y border-slate-900 font-semibold",
								children: [items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 7,
									className: "py-4 text-center text-slate-400",
									children: "No items available in order"
								}) }) : items.map((item, idx) => {
									const lineSubtotal = item.price * item.qty;
									const lineTax = Math.round(lineSubtotal * (gstRate / 100));
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-b border-slate-900",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2 px-3 border-r border-slate-900 text-center font-bold",
												children: [idx + 1, "."]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2 px-4 border-r border-slate-900 font-extrabold uppercase",
												children: item.productName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2 px-3 border-r border-slate-900 text-center",
												children: "0401"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2 px-3 border-r border-slate-900 text-center font-bold",
												children: item.qty
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2 px-3 border-r border-slate-900 text-right",
												children: ["₹", item.price]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2 px-3 border-r border-slate-900 text-right",
												children: ["₹", lineTax]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2 px-4 text-right font-extrabold",
												children: ["₹", (lineSubtotal + lineTax).toLocaleString()]
											})
										]
									}, idx);
								}), Array.from({ length: Math.max(0, 6 - items.length) }).map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-slate-900 h-8",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "border-r border-slate-900 text-center font-bold",
											children: [items.length + idx + 1, "."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "border-r border-slate-900" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "border-r border-slate-900" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "border-r border-slate-900" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "border-r border-slate-900" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "border-r border-slate-900" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {})
									]
								}, `empty-${idx}`))]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 grid grid-cols-12 border-2 border-slate-900 font-extrabold text-sm text-slate-900 bg-slate-100 rounded-lg overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-span-5 p-3 uppercase border-r-2 border-slate-900 tracking-wider",
								children: "TOTAL ALL DETAILS"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-span-2 p-3 text-center border-r-2 border-slate-900",
								children: totalQty
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-2 p-3 text-right border-r-2 border-slate-900",
								children: ["₹", taxAmount]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-3 p-3 text-right text-emerald-700 font-black",
								children: ["₹", grandTotal.toLocaleString()]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl bg-emerald-600 p-5 text-white shadow-sm flex flex-col justify-between",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5 text-xs font-bold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "uppercase",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "opacity-80",
											children: "BANK :"
										}), " STATE BANK OF INDIA"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "uppercase",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "opacity-80",
											children: "ACCOUNT NAME :"
										}), " MILKY MAN"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "uppercase",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "opacity-80",
											children: "ACCOUNT NUMBER :"
										}), " 45112170948"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "uppercase",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "opacity-80",
											children: "IFSC CODE :"
										}), " SBIN0008137"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "uppercase",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "opacity-80",
											children: "BRANCH :"
										}), " MAMALLAN NAGAR"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "uppercase",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "opacity-80",
											children: "UPI ID :"
										}), " MILKYMAN2023@NAVIAXIS"]
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl bg-emerald-600 p-5 text-white shadow-sm flex flex-col justify-between",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2 text-xs font-extrabold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between border-b border-emerald-500 pb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AMOUNT:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", itemsSubtotal.toLocaleString()] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between border-b border-emerald-500 pb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"ALL TAX (GST ",
											gstRate,
											"%):"
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", taxAmount.toLocaleString()] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between border-b border-emerald-500 pb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DELIVERY / CHARGES:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", deliveryCharge.toLocaleString()] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between text-sm font-black pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "TOTAL AMOUNT:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-amber-200",
											children: ["₹", grandTotal.toLocaleString()]
										})]
									})
								]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "font-extrabold text-xs uppercase tracking-wider text-slate-900 mb-1",
								children: "TERM AND CONDITIONS:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-slate-700",
								children: "PAYMENT FOR DAY TO DAY CLEAR FROM THE INVOICE DATE."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-emerald-600 mt-1 flex items-center gap-1",
								children: "HAPPY TO EATING THE ALL GOOD PRODUCTS 😊"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs font-bold space-y-1.5 text-slate-800",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-500",
										children: "PAYMENT INFORMATION:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "uppercase text-emerald-700 font-extrabold",
										children: order.payment
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "BILL AMOUNT:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", grandTotal.toLocaleString()] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "RECEIVED AMOUNT:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", isPaid ? grandTotal.toLocaleString() : "0"] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between border-t border-slate-300 pt-1 text-sm font-extrabold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CLOSING AMOUNT:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: isPaid ? "text-emerald-600" : "text-amber-600",
										children: ["₹", isPaid ? "0" : grandTotal.toLocaleString()]
									})]
								})
							]
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { InvoiceModal as t };
