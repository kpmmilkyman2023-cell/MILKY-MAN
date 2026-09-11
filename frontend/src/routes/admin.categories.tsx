import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { AppShell } from "@/components/app-shell";
import { adminNav } from "@/lib/navigation";
import { categories as initialCategories } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Edit, Trash2, FolderTree, Power, PowerOff, X } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api-client";

export const Route = createFileRoute("/admin/categories")({
  head: () => ({ meta: [{ title: "Manage Categories — D+ Milky Man" }] }),
  component: AdminCategories,
});

function AdminCategories() {
  const [list, setList] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  
  // Modal states
  const [isOpen, setIsOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const refreshList = async () => {
    const data = await api.getCategories();
    setList(data);
  };

  // Load from localStorage/API on mount
  useEffect(() => {
    refreshList();
  }, []);

  const filtered = list.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase())
  );

  const toggleActive = async (id: string) => {
    const item = list.find(c => c.id === id);
    if (!item) return;
    const updatedItem = { ...item, active: !item.active };
    await api.saveCategory(updatedItem);
    await refreshList();
    toast.success(`${item.name} has been ${item.active ? "disabled" : "enabled"}`);
  };

  const deleteCategory = async (id: string) => {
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

  const openEditModal = (cat: any) => {
    setEditId(cat.id);
    setName(cat.name);
    setDescription(cat.description);
    setIsOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Category name is required");
      return;
    }

    if (editId) {
      // Edit existing
      const existing = list.find(c => c.id === editId) || {};
      await api.saveCategory({ ...existing, name, description });
      toast.success("Category updated successfully");
    } else {
      // Create new
      const newCategory = {
        id: `cat_${Date.now()}`,
        name,
        description,
        active: true,
      };
      await api.saveCategory(newCategory);
      toast.success("Category created successfully");
    }
    await refreshList();
    setIsOpen(false);
  };

  return (
    <AppShell
      role="admin"
      navItems={adminNav}
      title="Categories"
      breadcrumbs={[
        { label: "Admin", to: "/admin/dashboard" },
        { label: "Categories" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search categories..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button 
            onClick={openAddModal}
            className="bg-primary hover:bg-primary/90 text-white gap-2 rounded-full px-6 shadow-soft"
          >
            <Plus className="h-4 w-4" /> Add Category
          </Button>
        </div>

        <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category Name</TableHead>
                <TableHead>Description</TableHead>
                {/* <TableHead className="text-center">Products Count</TableHead> */}
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <FolderTree className="h-8 w-8 text-muted-foreground/55" />
                      <p>No categories found.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-semibold">{c.name}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{c.description}</TableCell>
                    {/* <TableCell className="text-center font-medium">{c.productCount}</TableCell> */}
                    <TableCell>
                      <Badge className={c.active ? "bg-success/20 text-success" : "bg-muted text-muted-foreground"}>
                        {c.active ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          onClick={() => toggleActive(c.id)}
                          title={c.active ? "Disable" : "Enable"}
                        >
                          {c.active ? <PowerOff className="h-4 w-4 text-warning" /> : <Power className="h-4 w-4 text-success" />}
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => openEditModal(c)}
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-destructive hover:bg-destructive/10"
                          onClick={() => deleteCategory(c.id)}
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

      {/* Add / Edit Category Dialog Modal Overlay */}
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
              {editId ? "Edit Category" : "Add New Category"}
            </h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Category Name
                </label>
                <Input
                  placeholder="e.g. Fresh Milk, Premium Ghee"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-xl"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Description
                </label>
                <Input
                  placeholder="Brief description of category"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="rounded-xl"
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
