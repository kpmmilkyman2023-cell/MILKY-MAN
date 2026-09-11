import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Bell, LogOut, Search, ChevronRight, User, Globe, ExternalLink, ShoppingCart } from "lucide-react";
import { useState, useEffect } from "react";


import { toast } from "sonner";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

interface AppShellProps {
  navItems: NavItem[];
  title: string;
  breadcrumbs?: { label: string; to?: string }[];
  children: ReactNode;
  role: "admin" | "company";
}

export function AppShell({
  navItems,
  title,
  breadcrumbs,
  children,
  role,
}: AppShellProps) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-secondary/40">
        <AppSidebar navItems={navItems} />
        <div className="flex flex-1 flex-col">
          <AppHeader title={title} breadcrumbs={breadcrumbs} role={role} />
          <main className="flex-1 p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function AppSidebar({ navItems }: { navItems: NavItem[] }) {
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("mm_role");
    localStorage.removeItem("mm_user");
    toast.success("Signed out");
    navigate({ to: pathname.startsWith("/admin") ? "/admin/login" : "/company/login" });
  };

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarHeader className="p-4">
        {collapsed ? (
          <BrandLogo variant="compact" />
        ) : (
          <BrandLogo variant="onDark" />
        )}
      </SidebarHeader>
      <SidebarContent className="flex flex-col justify-between h-full">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive =
                  pathname === item.to || pathname.startsWith(item.to + "/");
                const isCartItem = item.to === "/company/cart";
                
                // Get cart count for sidebar
                const savedCart = typeof window !== "undefined" ? localStorage.getItem("mm_cart") : null;
                const cartList = savedCart ? JSON.parse(savedCart) : [];
                const totalCartQty = cartList.reduce((sum: number, i: any) => sum + i.qty, 0);

                return (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className="h-11 rounded-lg data-[active=true]:bg-white data-[active=true]:text-primary data-[active=true]:font-semibold data-[active=true]:shadow-soft"
                    >
                      <Link to={item.to} className="flex items-center justify-between gap-3 w-full">
                        <div className="flex items-center gap-3">
                          <item.icon className="h-5 w-5 shrink-0" />
                          {!collapsed && <span>{item.label}</span>}
                        </div>
                        {isCartItem && totalCartQty > 0 && (
                          <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-destructive px-1.5 text-[10px] font-bold text-white shadow-sm">
                            {totalCartQty}
                          </span>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
              
              {/* Logout button in sidebar menu */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={handleLogout}
                  className="h-11 rounded-lg text-sidebar-foreground/80 hover:text-destructive hover:bg-destructive/10 cursor-pointer"
                >
                  <div className="flex items-center gap-3 w-full">
                    <LogOut className="h-5 w-5 shrink-0" />
                    {!collapsed && <span>Logout</span>}
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        {!collapsed && (
          <p className="text-[10px] uppercase tracking-widest text-sidebar-foreground/60">
            © D+ Milky Man
          </p>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}

function AppHeader({
  title,
  breadcrumbs,
  role,
}: {
  title: string;
  breadcrumbs?: { label: string; to?: string }[];
  role: "admin" | "company";
}) {
  const navigate = useNavigate();
  const userRaw =
    typeof window !== "undefined" ? localStorage.getItem("mm_user") : null;
  const user = userRaw
    ? (JSON.parse(userRaw) as { email: string; name: string })
    : null;

  const [cartCount, setCartCount] = useState(0);

  const [notifications, setNotifications] = useState<any[]>([
    {
      id: "n1",
      title: "New Order Received",
      message: "Order #MM-1004 placed by Green Valley Stores for ₹3,678.",
      time: "Just now",
      read: false,
    },
    {
      id: "n2",
      title: "Company Registration Pending",
      message: "Sunrise Provisions submitted registration for admin approval.",
      time: "10 mins ago",
      read: false,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    toast.info("Notifications cleared");
  };


  const handleLogout = () => {
    localStorage.removeItem("mm_role");
    localStorage.removeItem("mm_user");
    toast.success("Signed out");
    navigate({ to: role === "admin" ? "/admin/login" : "/company/login" });
  };


  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const searchVal = formData.get("search") as string;
    if (searchVal.trim()) {
      if (role === "company") {
        navigate({ to: "/company/products" as any, search: { search: searchVal } as any });
      } else {
        navigate({ to: "/admin/products" as any, search: { search: searchVal } as any });
      }
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 px-4 py-3 backdrop-blur lg:px-8">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="text-foreground" />
        <div className="flex flex-1 flex-col">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {breadcrumbs?.map((b, i) => (
              <span key={i} className="flex items-center gap-2">
                {b.to ? (
                  <Link to={b.to} className="hover:text-primary">
                    {b.label}
                  </Link>
                ) : (
                  <span>{b.label}</span>
                )}
                {i < (breadcrumbs?.length ?? 0) - 1 && (
                  <ChevronRight className="h-3 w-3" />
                )}
              </span>
            ))}
          </div>
          <h1 className="font-display text-xl font-bold text-foreground flex flex-wrap items-center gap-2">
            <span>{title}</span>
            {role === "company" && user?.name && (
              <span className="text-sm font-normal text-muted-foreground border-l border-border pl-2">
                {user.name}
              </span>
            )}
          </h1>
        </div>

        <div className="hidden flex-col items-end text-right md:flex mr-4">
          <span className="text-xs text-muted-foreground">{currentDate}</span>
        </div>

        <form onSubmit={handleSearchSubmit} className="relative hidden w-72 md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            name="search"
            placeholder="Search products..."
            className="h-10 rounded-full bg-secondary pl-9"
          />
        </form>

        {/* Notification Bell Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-secondary" title="Notifications">
              <Bell className="h-5 w-5 text-foreground" />
              {unreadCount > 0 && (
                <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-destructive animate-pulse" />
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 sm:w-96 p-0 rounded-2xl shadow-xl border border-border">
            {/* Popover Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/30">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                <span className="font-bold text-sm text-foreground">Notifications</span>
                {unreadCount > 0 && (
                  <span className="text-[10px] bg-destructive text-white font-extrabold px-2 py-0.5 rounded-full">
                    {unreadCount} new
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Mark as read
                  </button>
                )}
                {notifications.length > 0 && (
                  <button
                    onClick={clearAllNotifications}
                    className="text-xs font-semibold text-muted-foreground hover:text-destructive transition-colors"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </div>

            {/* Popover Content list */}
            <div className="max-h-72 overflow-y-auto divide-y divide-border/60">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-xs text-muted-foreground">
                  No notifications to display.
                </div>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3.5 transition-colors ${
                      n.read ? "bg-background opacity-80" : "bg-primary/5 font-medium"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div
                        className={`h-2 w-2 rounded-full mt-1.5 shrink-0 ${
                          n.read ? "bg-muted" : "bg-primary"
                        }`}
                      />
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-foreground">{n.title}</p>
                          <span className="text-[10px] text-muted-foreground/80">{n.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-snug">{n.message}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Popover Footer */}
            <div className="p-2 border-t border-border bg-secondary/10 flex justify-between items-center px-4">
              <Link to="/admin/orders" className="text-xs font-semibold text-primary hover:underline">
                View Orders →
              </Link>
              {notifications.length > 0 && (
                <button
                  onClick={clearAllNotifications}
                  className="text-xs font-semibold text-destructive hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>



        {role === "company" && (
          <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-secondary" asChild>
            <Link to="/company/cart" title="View Cart">
              <ShoppingCart className="h-5 w-5 text-foreground" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>
          </Button>
        )}


        <Button
          variant="outline"
          size="sm"
          className="hidden sm:flex items-center gap-1.5 rounded-full border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 font-semibold px-3 text-xs"
          asChild
        >
          <Link to="/" target="_blank" rel="noopener noreferrer">
            <Globe className="h-3.5 w-3.5" /> Visit Site
            <ExternalLink className="h-3 w-3 opacity-60 ml-0.5" />
          </Link>
        </Button>

        <DropdownMenu>


          <DropdownMenuTrigger asChild>
            <button
              className={cn(
                "flex items-center gap-2 rounded-full border border-border bg-secondary py-1 pl-1 pr-3 transition hover:bg-accent",
              )}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <User className="h-4 w-4" />
              </div>
              <span className="hidden text-sm font-semibold sm:inline">
                {user?.name ?? "User"}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="text-sm font-semibold">
                  {user?.name ?? "User"}
                </span>
                <span className="text-xs text-muted-foreground">
                  {user?.email ?? ""}
                </span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 cursor-pointer text-emerald-600 font-semibold">
                <Globe className="h-4 w-4 text-emerald-600" /> Visit Website
              </Link>
            </DropdownMenuItem>
            {role === "company" && (
              <>
                <DropdownMenuItem asChild>
                  <Link to="/company/profile">Profile</Link>
                </DropdownMenuItem>
              </>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-destructive focus:text-destructive cursor-pointer"
            >
              <LogOut className="mr-2 h-4 w-4" /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}


export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "primary",
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: LucideIcon;
  tone?: "primary" | "success" | "warning" | "info";
}) {
  const tones: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    success: "bg-success/10 text-success",
    warning: "bg-warning/15 text-warning",
    info: "bg-info/10 text-info",
  };
  return (
    <div className="flex items-start justify-between rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p className="mt-2 font-display text-3xl font-extrabold text-foreground">
          {value}
        </p>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </div>
      <div
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-xl",
          tones[tone],
        )}
      >
        <Icon className="h-5 w-5" />
      </div>
    </div>
  );
}
