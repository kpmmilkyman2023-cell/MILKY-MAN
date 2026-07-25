import { Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";

export function PublicHeader() {
  const navigate = useNavigate();
  const isLoggedIn = typeof window !== "undefined" && localStorage.getItem("mm_role") === "company";
  const isAdmin = typeof window !== "undefined" && localStorage.getItem("mm_role") === "admin";
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (isAdmin) {
      navigate({ to: "/admin/dashboard" });
    }
  }, [isAdmin, navigate]);

  useEffect(() => {
    if (isLoggedIn) {
      const savedCart = localStorage.getItem("mm_cart");
      if (savedCart) {
        const items = JSON.parse(savedCart);
        const total = items.reduce((acc: number, item: any) => acc + item.qty, 0);
        setCartCount(total);
      }
    }
  }, [isLoggedIn]);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-white/95 backdrop-blur-md py-4 px-6 lg:px-10 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <BrandLogo />
        <nav className="hidden items-center gap-6 lg:gap-8 md:flex">
          {[
            { label: "Home", to: "/" },
            { label: "About Us", to: "/about" },
            { label: "Products", to: "/products" },
            { label: "Plants", to: "/plants" },
            { label: "Distributors", to: "/distributors" },
            { label: "Contact", to: "/contact" },
          ].map((n) => (
            <Link
              key={n.label}
              to={n.to}
              className="text-sm font-semibold text-primary transition-colors hover:text-primary-glow"
              activeProps={{
                className:
                  "text-sm font-bold text-primary border-b-2 border-primary pb-1",
              }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/admin/login"
            className="hidden text-xs font-semibold uppercase tracking-wider text-primary/80 hover:text-primary md:inline"
          >
            Admin
          </Link>
          
          {isLoggedIn && (
            <Link to="/company/cart" className="relative p-2 text-primary hover:text-primary-glow transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          )}

          {isLoggedIn ? (
            <Link to="/company/dashboard">
              <Button className="h-10 rounded-full bg-primary px-5 font-semibold text-primary-foreground shadow-soft hover:bg-primary-glow transition-all hover:scale-105 duration-300">
                <span>Dashboard</span>
              </Button>
            </Link>
          ) : (
            <Link to="/company/login">
              <Button className="h-10 rounded-full bg-primary px-5 font-semibold text-primary-foreground shadow-soft hover:bg-primary-glow transition-all hover:scale-105 duration-300">
                <span>Log In</span>
                <ShoppingCart className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
