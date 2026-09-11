import { Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";

export function PublicHeader() {
  const navigate = useNavigate();
  const isLoggedIn = typeof window !== "undefined" && localStorage.getItem("mm_role") === "company";
  const isAdmin = typeof window !== "undefined" && localStorage.getItem("mm_role") === "admin";
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

// Allow admins to view public landing pages freely without forced redirect


  useEffect(() => {
    const updateCartCount = () => {
      const savedCart = localStorage.getItem("mm_cart");
      if (savedCart) {
        const items = JSON.parse(savedCart);
        const total = items.reduce((acc: number, item: any) => acc + item.qty, 0);
        setCartCount(total);
      } else {
        setCartCount(0);
      }
    };

    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    const interval = setInterval(updateCartCount, 1000);
    return () => {
      window.removeEventListener("storage", updateCartCount);
      clearInterval(interval);
    };
  }, []);


  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-white/95 backdrop-blur-md py-4 px-6 lg:px-10 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <BrandLogo />
        
        {/* Desktop Navigation */}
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
          
          <Link to="/company/cart" title="View Shopping Cart" className="relative p-2 text-primary hover:text-primary-glow transition-colors">
            <ShoppingCart className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] px-1 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white shadow-sm">
                {cartCount}
              </span>
            )}
          </Link>


          {isAdmin ? (
            <Link to="/admin/dashboard" className="hidden md:inline-block">
              <Button className="h-10 rounded-full bg-emerald-700 px-5 font-semibold text-white shadow-soft hover:bg-emerald-800 transition-all hover:scale-105 duration-300">
                <span>Admin Panel</span>
              </Button>
            </Link>
          ) : isLoggedIn ? (
            <Link to="/company/dashboard" className="hidden md:inline-block">
              <Button className="h-10 rounded-full bg-primary px-5 font-semibold text-primary-foreground shadow-soft hover:bg-primary-glow transition-all hover:scale-105 duration-300">
                <span>Dashboard</span>
              </Button>
            </Link>
          ) : (
            <Link to="/company/login" className="hidden md:inline-block">
              <Button className="h-10 rounded-full bg-primary px-5 font-semibold text-primary-foreground shadow-soft hover:bg-primary-glow transition-all hover:scale-105 duration-300">
                <span>Log In</span>
                <ShoppingCart className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          )}


          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary hover:bg-accent md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mt-4 flex flex-col gap-4 border-t border-border pt-4 md:hidden animate-in fade-in slide-in-from-top-5 duration-200">
          <nav className="flex flex-col gap-3">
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
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-primary px-2 py-2 rounded hover:bg-accent transition-colors"
                activeProps={{
                  className: "text-sm font-bold text-primary bg-accent px-2 py-2 rounded",
                }}
                activeOptions={{ exact: true }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          
          <div className="flex flex-col gap-2 border-t border-border pt-3">
            {isLoggedIn ? (
              <Link to="/company/dashboard" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full h-10 rounded-full bg-primary font-semibold text-primary-foreground shadow-soft">
                  Dashboard
                </Button>
              </Link>
            ) : (
              <Link to="/company/login" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full h-10 rounded-full bg-primary font-semibold text-primary-foreground shadow-soft">
                  <span>Log In</span>
                  <ShoppingCart className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            )}
            <Link
              to="/admin/login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center text-xs font-semibold uppercase tracking-wider text-primary/80 py-2 hover:text-primary mt-2"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
