import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";
import { products as initialProducts, categories as initialCategories } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { type CMSContent } from "@/lib/cms-db";
import { getCmsContentFn } from "@/lib/cms-fns";
import { ShoppingCart, Search, ArrowUpDown, Filter } from "lucide-react";
import { toast } from "sonner";
import { api, playBellSound } from "@/lib/api-client";

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): { search?: string } => {
    return {
      search: (search.search as string) || undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Products — D+ Milky Man" },
      {
        name: "description",
        content:
          "Explore D+ Milky Man farm-fresh dairy collection including full cream milk, ghee, paneer, and curd.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const navigate = useNavigate();
  const searchParams = Route.useSearch();
  const { data: content } = useQuery<CMSContent>({
    queryKey: ["cmsContent"],
    queryFn: () => getCmsContentFn(),
  });

  const isLoggedIn = typeof window !== "undefined" && localStorage.getItem("mm_role") === "company";

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [categoriesList, setCategoriesList] = useState<any[]>([]);
  const [productsList, setProductsList] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState(searchParams.search || "");

  const refreshData = async () => {
    // Seed backend if empty
    await api.seedInitialDataIfEmpty(initialCategories, initialProducts);

    const cats = await api.getCategories();
    setCategoriesList(cats && cats.length > 0 ? cats : initialCategories);

    const prods = await api.getProducts();
    setProductsList(prods && prods.length > 0 ? prods : initialProducts);
  };

  useEffect(() => {
    refreshData();
  }, []);


  const handleAddToCart = (prod: any) => {
    if (isLoggedIn) {
      const cartKey = "mm_cart";
      const savedCart = localStorage.getItem(cartKey);
      const cart = savedCart ? JSON.parse(savedCart) : [];
      const defaultVariant = prod.variants[0] || { qty: "1 Unit", price: 0 };
      const cartItemId = `${prod.id}_${defaultVariant.qty}`;
      
      const existing = cart.find((item: any) => item.cartId === cartItemId);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          cartId: cartItemId,
          id: prod.id,
          name: prod.name,
          category: categoriesList.find(c => c.id === prod.categoryId)?.name || "Dairy",
          price: defaultVariant.price,
          qty: 1,
          variant: defaultVariant.qty,
          image: prod.image
        });
      }
      localStorage.setItem(cartKey, JSON.stringify(cart));
      playBellSound(); // Play chime sound on cart add
      
      toast.success(`${prod.name} added to cart!`, {
        description: "You can keep browsing and adding more items.",
      });
    } else {
      toast.info("Please log in to add products to your cart.");
      navigate({ to: "/company/login", search: { redirect: "/products" } });
    }
  };

  const pageData = content?.productsPage;

  const activeProductsList = (productsList && productsList.length > 0 ? productsList : initialProducts).filter(
    (p) => p.active !== false
  );

  const filteredProducts = activeProductsList
    .filter((prod) => {
      const matchesSearch =
        prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        prod.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "all" || prod.categoryId === activeCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => a.name.localeCompare(b.name));


  return (
    <div className="relative min-h-screen overflow-hidden bg-white flex flex-col justify-between">
      {/* Green curved background panel - Background Only */}
      <div
        className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-hero lg:block pointer-events-none z-0 opacity-15"
        style={{
          clipPath: "ellipse(85% 110% at 20% 50%)",
        }}
      />
      <div className="absolute inset-y-0 left-0 w-full bg-gradient-hero lg:hidden opacity-10 pointer-events-none z-0" />

      <div className="relative z-10 flex-1 flex flex-col justify-between">
        <PublicHeader />

        {/* Hero Section */}
        <section className="py-12 px-6 lg:px-10 text-center">
          <div className="max-w-4xl mx-auto space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-primary">
              {pageData?.title ?? "Our Premium Dairy Range"}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {pageData?.description ??
                "Sourced fresh from clean, local farms."}
            </p>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="px-6 lg:px-10 max-w-6xl w-full mx-auto mb-8 space-y-6">
          <div className="grid gap-4 md:grid-cols-2 rounded-2xl border border-border bg-white p-5 shadow-soft">
            <div className="space-y-1">
              <Label htmlFor="search">Search Products</Label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="pl-9 rounded-xl h-10 border-border"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label>Quick Category Filter</Label>
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                <Button
                  variant={activeCategory === "all" ? "default" : "outline"}
                  onClick={() => setActiveCategory("all")}
                  className={`rounded-full h-9 px-4 text-xs ${activeCategory === "all" ? "bg-primary text-white" : "border-border text-foreground hover:bg-secondary"}`}
                >
                  All
                </Button>
                {categoriesList
                  .filter((cat) => cat.active !== false)
                  .map((cat) => (
                  <Button
                    key={cat.id}
                    variant={activeCategory === cat.id ? "default" : "outline"}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full h-9 px-4 text-xs ${activeCategory === cat.id ? "bg-primary text-white" : "border-border text-foreground hover:bg-secondary"}`}
                  >
                    {cat.name}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="px-6 lg:px-10 max-w-6xl mx-auto mb-24 w-full">
          {filteredProducts.length === 0 ? (
            <div className="text-center rounded-3xl border border-dashed border-border p-12 bg-white shadow-soft">
              <Filter className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
              <h3 className="font-semibold text-lg">No products match your filters</h3>
              <p className="text-sm text-muted-foreground mt-1">Try adjusting your search queries.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((prod, idx) => (
                <div
                  key={prod.id}
                  className="group relative flex flex-col justify-between rounded-3xl border border-border bg-white p-6 shadow-soft card-3d-reveal card-3d-interactive"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div>
                    <div className="aspect-square w-full rounded-2xl bg-secondary/30 overflow-hidden mb-6 flex items-center justify-center p-4">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="font-display text-xl font-bold text-primary mb-2">
                      {prod.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {prod.description}
                    </p>
                  </div>
                  <div className="space-y-4 pt-4 border-t border-border/60">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-muted-foreground uppercase">
                        Variants
                      </span>
                      <span className="text-lg font-extrabold text-primary">
                        ₹{prod.variants[0]?.price}
                        <span className="text-xs font-normal text-muted-foreground">
                          {" "}
                          / {prod.variants[0]?.qty}
                        </span>
                      </span>
                    </div>
                    <Button 
                      onClick={() => handleAddToCart(prod)}
                      className="w-full rounded-full bg-primary hover:bg-primary-glow text-white font-semibold cursor-pointer"
                    >
                      Add to Cart
                      <ShoppingCart className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <PublicFooter />
    </div>
  );
}
