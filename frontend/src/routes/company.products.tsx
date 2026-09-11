import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Search, ShoppingCart, Info, Check, Filter, ArrowUpDown } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { companyNav } from "@/lib/navigation";
import { products as initialProducts, categories as initialCategories, type Product } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

import { api } from "@/lib/api-client";

export const Route = createFileRoute("/company/products")({
  validateSearch: (search: Record<string, unknown>): { search?: string } => {
    return {
      search: (search.search as string) || undefined,
    };
  },
  head: () => ({ meta: [{ title: "Company Products — D+ Milky Man" }] }),
  component: CompanyProductsPage,
});

function CompanyProductsPage() {
  const navigate = useNavigate();
  const searchParams = Route.useSearch();
  const [searchQuery, setSearchQuery] = useState(searchParams.search || "");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedQtyVariant, setSelectedQtyVariant] = useState<{ qty: string; price: number } | null>(null);
  const [orderQty, setOrderQty] = useState<number>(1);

  const [categoriesList, setCategoriesList] = useState<any[]>([]);
  const [productsList, setProductsList] = useState<any[]>([]);

  useEffect(() => {
    const refreshData = async () => {
      const cats = await api.getCategories();
      setCategoriesList(cats);

      const prods = await api.getProducts();
      setProductsList(prods);
    };
    refreshData();
  }, []);

  const handleAddToCart = (prod: Product, variant: { qty: string; price: number }, count: number) => {
    const cartKey = "mm_cart";
    const savedCart = localStorage.getItem(cartKey);
    const cart = savedCart ? JSON.parse(savedCart) : [];

    const cartItemId = `${prod.id}_${variant.qty}`;
    const existing = cart.find((item: any) => item.cartId === cartItemId);
    
    if (existing) {
      existing.qty += count;
    } else {
      cart.push({
        cartId: cartItemId,
        id: prod.id,
        name: prod.name,
        category: categoriesList.find(c => c.id === prod.categoryId)?.name || "Dairy",
        price: variant.price,
        qty: count,
        variant: variant.qty,
        image: prod.image,
      });
    }
    
    localStorage.setItem(cartKey, JSON.stringify(cart));
    toast.success(`${prod.name} (${variant.qty} x ${count}) added to cart!`);
    setSelectedProduct(null);
    setOrderQty(1);
  };

  const handleOpenDetails = (prod: Product) => {
    setSelectedProduct(prod);
    setSelectedQtyVariant(prod.variants[0] || null);
    setOrderQty(1);
  };

  // Filter products (hide products whose category or product status is disabled)
  const filteredProducts = productsList
    .filter((prod) => {
      const isCatActive = categoriesList.find((c) => c.id === prod.categoryId)?.active !== false;
      const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        prod.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || prod.categoryId === selectedCategory;
      return prod.active !== false && isCatActive && matchesSearch && matchesCategory;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  const activeCategoriesList = categoriesList.filter((c) => c.active !== false);

  return (
    <AppShell
      role="company"
      navItems={companyNav}
      title="Order Products"
      breadcrumbs={[
        { label: "Home", to: "/company/dashboard" },
        { label: "Products" },
      ]}
    >
      <div className="space-y-6">
        {/* Search Panel */}
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft md:flex-row md:items-end">
          <div className="flex-1 space-y-2">
            <Label htmlFor="search">Search Products</Label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, description..."
                className="pl-9 h-11 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "rounded-full whitespace-nowrap px-6",
              selectedCategory === "all" ? "bg-primary text-white" : "border-border text-foreground hover:bg-secondary"
            )}
          >
            All Categories
          </Button>
          {activeCategoriesList.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "rounded-full whitespace-nowrap px-6",
                selectedCategory === cat.id ? "bg-primary text-white" : "border-border text-foreground hover:bg-secondary"
              )}
            >
              {cat.name}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center">
            <Filter className="h-10 w-10 text-muted-foreground mb-3" />
            <h3 className="font-semibold text-lg">No products found</h3>
            <p className="text-sm text-muted-foreground max-w-sm mt-1">
              Try adjusting your search query or switching categories to find what you're looking for.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((prod) => {
              const defaultVariant = prod.variants[0];
              return (
                <div
                  key={prod.id}
                  className="group flex flex-col justify-between rounded-3xl border border-border bg-card p-5 shadow-soft hover:shadow-elevated transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-square w-full rounded-2xl bg-secondary/30 overflow-hidden mb-4 flex items-center justify-center p-4">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-background border border-border shadow-sm">
                        {categoriesList.find(c => c.id === prod.categoryId)?.name || "Dairy"}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-muted-foreground text-xs mt-1 line-clamp-2 min-h-[2rem]">
                      {prod.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-border/60">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-muted-foreground">Price starting from</span>
                        <p className="text-lg font-extrabold text-primary leading-none mt-0.5">
                          ₹{defaultVariant?.price}
                          <span className="text-xs font-normal text-muted-foreground"> / {defaultVariant?.qty}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-bold text-muted-foreground block">Stock</span>
                        <span className={cn(
                          "text-xs font-semibold",
                          prod.stock > 50 ? "text-success" : prod.stock > 10 ? "text-warning" : "text-destructive"
                        )}>
                          {prod.stock} units
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant="outline"
                        onClick={() => handleOpenDetails(prod)}
                        className="rounded-full text-xs h-10 border-border text-foreground hover:bg-secondary cursor-pointer"
                      >
                        <Info className="h-4 w-4 mr-1.5" />
                        Details
                      </Button>
                      <Button
                        onClick={() => handleAddToCart(prod, defaultVariant, 1)}
                        className="rounded-full text-xs h-10 bg-primary hover:bg-primary-glow text-white cursor-pointer"
                        disabled={prod.stock === 0}
                      >
                        Add to Cart
                        <ShoppingCart className="h-4 w-4 ml-1.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Product Details Dialog */}
      <Dialog open={selectedProduct !== null} onOpenChange={(open) => !open && setSelectedProduct(null)}>
        {selectedProduct && (
          <DialogContent className="sm:max-w-[500px] rounded-3xl p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-primary">{selectedProduct.name}</DialogTitle>
              <DialogDescription className="text-sm">
                Category: {categoriesList.find(c => c.id === selectedProduct.categoryId)?.name || "Dairy"}
              </DialogDescription>
            </DialogHeader>

            <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-6 py-4">
              <div className="aspect-[4/3] w-full rounded-2xl bg-secondary/30 flex items-center justify-center p-6 border border-border/40">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="max-h-full object-contain"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Description</h4>
                  <p className="text-sm text-foreground">{selectedProduct.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Availability</h4>
                    <span className={cn(
                      "text-sm font-semibold",
                      selectedProduct.stock > 0 ? "text-success" : "text-destructive"
                    )}>
                      {selectedProduct.stock > 0 ? `In Stock (${selectedProduct.stock} units)` : "Out of Stock"}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Brand Integrity</h4>
                    <span className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-success" /> 100% Fresh Dairy
                    </span>
                  </div>
                </div>

                {/* Quantity Options Selector */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Select Quantity Option</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedProduct.variants.map((v) => (
                      <button
                        key={v.qty}
                        type="button"
                        onClick={() => setSelectedQtyVariant(v)}
                        className={cn(
                          "flex flex-col items-center justify-center p-3 rounded-2xl border transition-all text-center",
                          selectedQtyVariant?.qty === v.qty
                            ? "border-primary bg-primary/5 text-primary ring-2 ring-primary/20"
                            : "border-border bg-card text-foreground hover:bg-secondary"
                        )}
                      >
                        <span className="font-semibold text-sm">{v.qty}</span>
                        <span className="text-xs font-bold mt-1 text-primary">₹{v.price}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Qty count selector */}
                {selectedQtyVariant && (
                  <div className="flex items-center justify-between border-t border-border/60 pt-4">
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Order Quantity</h4>
                      <p className="text-lg font-extrabold text-foreground">
                        Total: ₹{(selectedQtyVariant.price * orderQty).toLocaleString()}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 rounded-full"
                        onClick={() => setOrderQty(Math.max(1, orderQty - 1))}
                        disabled={orderQty <= 1}
                      >
                        -
                      </Button>
                      <span className="font-bold text-lg w-6 text-center">{orderQty}</span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 rounded-full"
                        onClick={() => setOrderQty(Math.min(selectedProduct.stock, orderQty + 1))}
                        disabled={orderQty >= selectedProduct.stock}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0 pt-4 border-t border-border/60">
              <Button
                type="button"
                variant="outline"
                className="rounded-full flex-1"
                onClick={() => setSelectedProduct(null)}
              >
                Continue Shopping
              </Button>
              {selectedQtyVariant && (
                <Button
                  type="button"
                  className="rounded-full bg-primary hover:bg-primary-glow text-white flex-1"
                  onClick={() => handleAddToCart(selectedProduct, selectedQtyVariant, orderQty)}
                  disabled={selectedProduct.stock === 0}
                >
                  Add to Cart
                  <ShoppingCart className="ml-2 h-4 w-4" />
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </AppShell>
  );
}
