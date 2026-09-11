import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { AppShell } from "@/components/app-shell";
import { adminNav } from "@/lib/navigation";
import { products as initialProducts, categories as initialCategories } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Edit, Trash2, Package, Power, PowerOff, X } from "lucide-react";
import { toast } from "sonner";

import { api } from "@/lib/api-client";

export const Route = createFileRoute("/admin/products")({
  head: () => ({ meta: [{ title: "Manage Products — D+ Milky Man" }] }),
  component: AdminProducts,
});

function AdminProducts() {
  const [list, setList] = useState<any[]>([]);
  const [categoriesList, setCategoriesList] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  // Modal states
  const [isOpen, setIsOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [stock, setStock] = useState("100");
  const [variantQty, setVariantQty] = useState("1 L");
  const [variantPrice, setVariantPrice] = useState("50");
  const [imageUrl, setImageUrl] = useState("");

  const refreshList = async () => {
    const cats = await api.getCategories();
    setCategoriesList(cats);
    const prods = await api.getProducts();
    setList(prods);
  };

  // Load categories and products on mount
  useEffect(() => {
    refreshList();
  }, []);

  const getCategoryName = (catId: string) => {
    return categoriesList.find((c) => c.id === catId)?.name ?? "Unknown";
  };

  const filtered = list.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      getCategoryName(p.categoryId).toLowerCase().includes(search.toLowerCase())
  );

  const toggleActive = async (id: string) => {
    const item = list.find(p => p.id === id);
    if (!item) return;
    const updatedItem = { ...item, active: !item.active };
    await api.saveProduct(updatedItem);
    await refreshList();
    toast.success(`${item.name} has been ${item.active ? "disabled" : "enabled"}`);
  };

  const deleteProduct = async (id: string) => {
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

  const openEditModal = (p: any) => {
    setEditId(p.id);
    setName(p.name);
    setCategoryId(p.categoryId);
    setStock(p.stock.toString());
    setVariantQty(p.variants[0]?.qty ?? "1 L");
    setVariantPrice(p.variants[0]?.price.toString() ?? "50");
    setImageUrl(p.image || "");
    setIsOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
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

    const variants = [{ qty: variantQty, price: priceNum }];
    const finalImage = imageUrl || "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=400";

    const prodObj = editId 
      ? { ...list.find(p => p.id === editId), name, categoryId, stock: stockNum, variants, image: finalImage }
      : { id: `prod_${Date.now()}`, name, categoryId, description: "", image: finalImage, variants, stock: stockNum, active: true };

    await api.saveProduct(prodObj);
    toast.success(editId ? "Product updated successfully" : "Product added successfully");
    await refreshList();
    setIsOpen(false);
  };

  return (
    <AppShell
      role="admin"
      navItems={adminNav}
      title="Products"
      breadcrumbs={[
        { label: "Admin", to: "/admin/dashboard" },
        { label: "Products" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search products, categories..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button 
            onClick={openAddModal}
            className="bg-primary hover:bg-primary/90 text-white gap-2 rounded-full px-6 shadow-soft"
          >
            <Plus className="h-4 w-4" /> Add Product
          </Button>
        </div>

        <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Variants / Price</TableHead>
                <TableHead className="text-center">Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <Package className="h-8 w-8 text-muted-foreground/55" />
                      <p>No products found.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-semibold">{p.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-secondary/30">
                        {getCategoryName(p.categoryId)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-0.5 text-sm">
                        {p.variants.map((v: any) => (
                          <span key={v.qty}>
                            {v.qty}: <span className="font-medium text-primary">₹{v.price}</span>
                          </span>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-center font-medium">
                      <span className={p.stock < 50 ? "text-destructive" : ""}>{p.stock} units</span>
                    </TableCell>
                    <TableCell>
                      <Badge className={p.active ? "bg-success/20 text-success" : "bg-muted text-muted-foreground"}>
                        {p.active ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          onClick={() => toggleActive(p.id)}
                          title={p.active ? "Disable" : "Enable"}
                        >
                          {p.active ? <PowerOff className="h-4 w-4 text-warning" /> : <Power className="h-4 w-4 text-success" />}
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => openEditModal(p)}
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-destructive hover:bg-destructive/10"
                          onClick={() => deleteProduct(p.id)}
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Add / Edit Product Dialog Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md bg-background rounded-2xl border border-border p-6 shadow-elevated animate-fade-in duration-200">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 rounded-full p-1 text-muted-foreground hover:bg-secondary transition"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="font-display text-xl font-bold mb-4">
              {editId ? "Edit Product" : "Add New Product"}
            </h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Product Name
                </label>
                <Input
                  placeholder="e.g. Full Cream Milk"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-xl"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Category
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full flex h-10 rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  required
                >
                  <option value="" disabled>Select category...</option>
                  {categoriesList
                    .filter((c) => c.active !== false || c.id === categoryId)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}{!c.active ? " (Disabled)" : ""}
                      </option>
                    ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
                  Product Image
                </label>
                <div className="space-y-2">
                  <Input
                    placeholder="Paste Image URL..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="rounded-xl text-xs"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">Or:</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="text-xs text-muted-foreground file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-secondary file:text-foreground hover:file:bg-muted cursor-pointer"
                    />
                  </div>
                  {imageUrl && (
                    <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-secondary overflow-hidden">
                      <img src={imageUrl} alt="Preview" className="max-h-full max-w-full object-contain" />
                    </div>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Variant Qty
                  </label>
                  <Input
                    placeholder="e.g. 500 ml, 1 L, 250 g"
                    value={variantQty}
                    onChange={(e) => setVariantQty(e.target.value)}
                    className="rounded-xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Price (₹)
                  </label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="e.g. 60"
                    value={variantPrice}
                    onChange={(e) => setVariantPrice(e.target.value)}
                    className="rounded-xl"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Initial Stock (units)
                </label>
                <Input
                  type="number"
                  placeholder="e.g. 100"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="rounded-xl"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full px-6"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-primary hover:bg-primary/95 text-white rounded-full px-6"
                >
                  {editId ? "Update" : "Create"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
