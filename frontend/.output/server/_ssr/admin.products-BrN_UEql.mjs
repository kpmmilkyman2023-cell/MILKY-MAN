import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { C as PowerOff, D as Package, S as Power, l as Trash2, t as X, u as SquarePen, w as Plus, y as Search } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as adminNav, t as AppShell } from "./navigation-DcEedetc.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { t as api } from "./api-client-CFpYEarF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.products-BrN_UEql.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminProducts() {
	const [list, setList] = (0, import_react.useState)([]);
	const [categoriesList, setCategoriesList] = (0, import_react.useState)([]);
	const [search, setSearch] = (0, import_react.useState)("");
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	const [editId, setEditId] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("");
	const [categoryId, setCategoryId] = (0, import_react.useState)("");
	const [stock, setStock] = (0, import_react.useState)("100");
	const [variantQty, setVariantQty] = (0, import_react.useState)("1 L");
	const [variantPrice, setVariantPrice] = (0, import_react.useState)("50");
	const [imageUrl, setImageUrl] = (0, import_react.useState)("");
	const refreshList = async () => {
		const cats = await api.getCategories();
		setCategoriesList(cats);
		const prods = await api.getProducts();
		setList(prods);
	};
	(0, import_react.useEffect)(() => {
		refreshList();
	}, []);
	const getCategoryName = (catId) => {
		return categoriesList.find((c) => c.id === catId)?.name ?? "Unknown";
	};
	const filtered = list.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || getCategoryName(p.categoryId).toLowerCase().includes(search.toLowerCase()));
	const toggleActive = async (id) => {
		const item = list.find((p) => p.id === id);
		if (!item) return;
		const updatedItem = {
			...item,
			active: !item.active
		};
		await api.saveProduct(updatedItem);
		await refreshList();
		toast.success(`${item.name} has been ${item.active ? "disabled" : "enabled"}`);
	};
	const deleteProduct = async (id) => {
		await api.deleteProduct(id);
		await refreshList();
		toast.error("Product deleted");
	};
	const openAddModal = () => {
		setEditId(null);
		setName("");
		const firstActiveCat = categoriesList.find((c) => c.active !== false);
		setCategoryId(firstActiveCat?.id ?? "");
		setStock("100");
		setVariantQty("1 L");
		setVariantPrice("50");
		setImageUrl("");
		setIsOpen(true);
	};
	const openEditModal = (p) => {
		setEditId(p.id);
		setName(p.name);
		setCategoryId(p.categoryId);
		setStock(p.stock.toString());
		setVariantQty(p.variants[0]?.qty ?? "1 L");
		setVariantPrice(p.variants[0]?.price.toString() ?? "50");
		setImageUrl(p.image || "");
		setIsOpen(true);
	};
	const handleFileChange = (e) => {
		const file = e.target.files?.[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setImageUrl(reader.result);
			};
			reader.readAsDataURL(file);
		}
	};
	const handleSave = async (e) => {
		e.preventDefault();
		if (!name.trim()) {
			toast.error("Product name is required");
			return;
		}
		if (!categoryId) {
			toast.error("Please select a category");
			return;
		}
		const priceNum = parseFloat(variantPrice);
		if (isNaN(priceNum) || priceNum <= 0) {
			toast.error("Enter a valid price");
			return;
		}
		const stockNum = parseInt(stock);
		if (isNaN(stockNum) || stockNum < 0) {
			toast.error("Enter a valid stock amount");
			return;
		}
		const variants = [{
			qty: variantQty,
			price: priceNum
		}];
		const finalImage = imageUrl || "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=400";
		const prodObj = editId ? {
			...list.find((p) => p.id === editId),
			name,
			categoryId,
			stock: stockNum,
			variants,
			image: finalImage
		} : {
			id: `prod_${Date.now()}`,
			name,
			categoryId,
			description: "",
			image: finalImage,
			variants,
			stock: stockNum,
			active: true
		};
		await api.saveProduct(prodObj);
		toast.success(editId ? "Product updated successfully" : "Product added successfully");
		await refreshList();
		setIsOpen(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "admin",
		navItems: adminNav,
		title: "Products",
		breadcrumbs: [{
			label: "Admin",
			to: "/admin/dashboard"
		}, { label: "Products" }],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-w-sm flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Search products, categories...",
						className: "pl-9",
						value: search,
						onChange: (e) => setSearch(e.target.value)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: openAddModal,
					className: "bg-primary hover:bg-primary/90 text-white gap-2 rounded-full px-6 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Add Product"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-border bg-card shadow-soft overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Product Name" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Category" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Variants / Price" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-center",
						children: "Stock"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Actions"
					})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 6,
					className: "h-32 text-center text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center justify-center space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-8 w-8 text-muted-foreground/55" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No products found." })]
					})
				}) }) : filtered.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-semibold",
						children: p.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "outline",
						className: "bg-secondary/30",
						children: getCategoryName(p.categoryId)
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col gap-0.5 text-sm",
						children: p.variants.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							v.qty,
							": ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-medium text-primary",
								children: ["₹", v.price]
							})
						] }, v.qty))
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-center font-medium",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: p.stock < 50 ? "text-destructive" : "",
							children: [p.stock, " units"]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						className: p.active ? "bg-success/20 text-success" : "bg-muted text-muted-foreground",
						children: p.active ? "Active" : "Inactive"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									className: "h-8 w-8 text-muted-foreground hover:text-foreground",
									onClick: () => toggleActive(p.id),
									title: p.active ? "Disable" : "Enable",
									children: p.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PowerOff, { className: "h-4 w-4 text-warning" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: "h-4 w-4 text-success" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									onClick: () => openEditModal(p),
									className: "h-8 w-8 text-muted-foreground hover:text-foreground",
									title: "Edit",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									className: "h-8 w-8 text-destructive hover:bg-destructive/10",
									onClick: () => deleteProduct(p.id),
									title: "Delete",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})
							]
						})
					})
				] }, p.id)) })] })
			})]
		}), isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full max-w-md bg-background rounded-2xl border border-border p-6 shadow-elevated animate-fade-in duration-200",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setIsOpen(false),
						className: "absolute right-4 top-4 rounded-full p-1 text-muted-foreground hover:bg-secondary transition",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl font-bold mb-4",
						children: editId ? "Edit Product" : "Add New Product"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSave,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Product Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "e.g. Full Cream Milk",
									value: name,
									onChange: (e) => setName(e.target.value),
									className: "rounded-xl",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Category"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: categoryId,
									onChange: (e) => setCategoryId(e.target.value),
									className: "w-full flex h-10 rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
									required: true,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										disabled: true,
										children: "Select category..."
									}), categoriesList.filter((c) => c.active !== false || c.id === categoryId).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: c.id,
										children: [c.name, !c.active ? " (Disabled)" : ""]
									}, c.id))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-bold uppercase tracking-wider text-muted-foreground block",
									children: "Product Image"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											placeholder: "Paste Image URL...",
											value: imageUrl,
											onChange: (e) => setImageUrl(e.target.value),
											className: "rounded-xl text-xs"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-muted-foreground uppercase font-bold",
												children: "Or:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												accept: "image/*",
												onChange: handleFileChange,
												className: "text-xs text-muted-foreground file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-secondary file:text-foreground hover:file:bg-muted cursor-pointer"
											})]
										}),
										imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-secondary overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: imageUrl,
												alt: "Preview",
												className: "max-h-full max-w-full object-contain"
											})
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
										children: "Variant Qty"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										placeholder: "e.g. 500 ml, 1 L, 250 g",
										value: variantQty,
										onChange: (e) => setVariantQty(e.target.value),
										className: "rounded-xl",
										required: true
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
										children: "Price (₹)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										step: "0.01",
										placeholder: "e.g. 60",
										value: variantPrice,
										onChange: (e) => setVariantPrice(e.target.value),
										className: "rounded-xl",
										required: true
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Initial Stock (units)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									placeholder: "e.g. 100",
									value: stock,
									onChange: (e) => setStock(e.target.value),
									className: "rounded-xl",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2 pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									onClick: () => setIsOpen(false),
									className: "rounded-full px-6",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									className: "bg-primary hover:bg-primary/95 text-white rounded-full px-6",
									children: editId ? "Update" : "Create"
								})]
							})
						]
					})
				]
			})
		})]
	});
}
//#endregion
export { AdminProducts as component };
