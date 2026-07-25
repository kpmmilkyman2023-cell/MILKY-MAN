import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { C as PowerOff, S as Power, W as FolderTree, l as Trash2, t as X, u as SquarePen, w as Plus, y as Search } from "../_libs/lucide-react.mjs";
import { n as Button } from "./button-BTqzCnfc.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as adminNav, t as AppShell } from "./navigation-QXHTbVhg.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { t as api } from "./api-client-B1WpbuI2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.categories-Cnu38TQS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminCategories() {
	const [list, setList] = (0, import_react.useState)([]);
	const [search, setSearch] = (0, import_react.useState)("");
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	const [editId, setEditId] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const refreshList = async () => {
		const data = await api.getCategories();
		setList(data);
	};
	(0, import_react.useEffect)(() => {
		refreshList();
	}, []);
	const filtered = list.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase()));
	const toggleActive = async (id) => {
		const item = list.find((c) => c.id === id);
		if (!item) return;
		const updatedItem = {
			...item,
			active: !item.active
		};
		await api.saveCategory(updatedItem);
		await refreshList();
		toast.success(`${item.name} has been ${item.active ? "disabled" : "enabled"}`);
	};
	const deleteCategory = async (id) => {
		await api.deleteCategory(id);
		await refreshList();
		toast.error("Category deleted");
	};
	const openAddModal = () => {
		setEditId(null);
		setName("");
		setDescription("");
		setIsOpen(true);
	};
	const openEditModal = (cat) => {
		setEditId(cat.id);
		setName(cat.name);
		setDescription(cat.description);
		setIsOpen(true);
	};
	const handleSave = async (e) => {
		e.preventDefault();
		if (!name.trim()) {
			toast.error("Category name is required");
			return;
		}
		if (editId) {
			const existing = list.find((c) => c.id === editId) || {};
			await api.saveCategory({
				...existing,
				name,
				description
			});
			toast.success("Category updated successfully");
		} else {
			const newCategory = {
				id: `cat_${Date.now()}`,
				name,
				description,
				active: true
			};
			await api.saveCategory(newCategory);
			toast.success("Category created successfully");
		}
		await refreshList();
		setIsOpen(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "admin",
		navItems: adminNav,
		title: "Categories",
		breadcrumbs: [{
			label: "Admin",
			to: "/admin/dashboard"
		}, { label: "Categories" }],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-w-sm flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						placeholder: "Search categories...",
						className: "pl-9",
						value: search,
						onChange: (e) => setSearch(e.target.value)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: openAddModal,
					className: "bg-primary hover:bg-primary/90 text-white gap-2 rounded-full px-6 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Add Category"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-border bg-card shadow-soft overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Category Name" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Description" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-center",
						children: "Products Count"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Actions"
					})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 5,
					className: "h-32 text-center text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center justify-center space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderTree, { className: "h-8 w-8 text-muted-foreground/55" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No categories found." })]
					})
				}) }) : filtered.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-semibold",
						children: c.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-muted-foreground text-sm",
						children: c.description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-center font-medium",
						children: c.productCount
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						className: c.active ? "bg-success/20 text-success" : "bg-muted text-muted-foreground",
						children: c.active ? "Active" : "Inactive"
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
									onClick: () => toggleActive(c.id),
									title: c.active ? "Disable" : "Enable",
									children: c.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PowerOff, { className: "h-4 w-4 text-warning" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: "h-4 w-4 text-success" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									onClick: () => openEditModal(c),
									className: "h-8 w-8 text-muted-foreground hover:text-foreground",
									title: "Edit",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									className: "h-8 w-8 text-destructive hover:bg-destructive/10",
									onClick: () => deleteCategory(c.id),
									title: "Delete",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})
							]
						})
					})
				] }, c.id)) })] })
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
						children: editId ? "Edit Category" : "Add New Category"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSave,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Category Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "e.g. Fresh Milk, Premium Ghee",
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
									children: "Description"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "Brief description of category",
									value: description,
									onChange: (e) => setDescription(e.target.value),
									className: "rounded-xl"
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
export { AdminCategories as component };
