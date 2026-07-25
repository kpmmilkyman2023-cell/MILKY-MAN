import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ClipboardList,
  User,
  ShoppingBag,
  Clock,
  Truck,
  Wallet,
  IndianRupee,
  Megaphone,
  PlusCircle,
  HelpCircle,
  TrendingUp,
  BarChart3,
  Calendar,
  MessageSquare,
  Sparkles,
  Check,
} from "lucide-react";
import { AppShell, StatCard } from "@/components/app-shell";
import { companyNav } from "@/lib/navigation";
import { orders as initialOrders, products as initialProducts, type Order } from "@/lib/mock-data";
import { StatusBadge } from "@/routes/admin.dashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { toast } from "sonner";
import { api } from "@/lib/api-client";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export const Route = createFileRoute("/company/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — D+ Milky Man" }] }),
  component: CompanyDashboard,
});

const mockSpendingData = [
  { month: "Jan", spend: 4500 },
  { month: "Feb", spend: 8200 },
  { month: "Mar", spend: 9500 },
  { month: "Apr", spend: 11000 },
  { month: "May", spend: 12800 },
  { month: "Jun", spend: 14200 },
  { month: "Jul", spend: 16800 },
];

const mockDailyTrend = [
  { name: "Mon", orders: 2 },
  { name: "Tue", orders: 5 },
  { name: "Wed", orders: 3 },
  { name: "Thu", orders: 8 },
  { name: "Fri", orders: 6 },
  { name: "Sat", orders: 9 },
  { name: "Sun", orders: 4 },
];

const mockWeeklyTrend = [
  { name: "W1", orders: 15 },
  { name: "W2", orders: 25 },
  { name: "W3", orders: 20 },
  { name: "W4", orders: 32 },
];

const mockMonthlyTrend = [
  { name: "Jan", orders: 45 },
  { name: "Feb", orders: 60 },
  { name: "Mar", orders: 55 },
  { name: "Apr", orders: 75 },
  { name: "May", orders: 90 },
  { name: "Jun", orders: 85 },
  { name: "Jul", orders: 110 },
];

const mockYearlyTrend = [
  { name: "2023", orders: 650 },
  { name: "2024", orders: 850 },
  { name: "2025", orders: 1100 },
  { name: "2026", orders: 1450 },
];

const COLORS = ["#00A859", "#007BFF", "#FFC107", "#DC3545", "#6F42C1"];

function CompanyDashboard() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [productsList, setProductsList] = useState<any[]>([]);
  const [showAdminContact, setShowAdminContact] = useState(false);
  const [trendRange, setTrendRange] = useState<"daily" | "weekly" | "monthly" | "yearly">("daily");

  useEffect(() => {
    const refreshData = async () => {
      const orderList = await api.getOrders();
      setOrders(orderList);
      
      const prodList = await api.getProducts();
      setProductsList(prodList);
    };
    refreshData();
  }, []);

  const myOrders = orders.filter((o) => o.companyId === "c1");

  // Summary Metrics calculations
  const totalOrders = myOrders.length;
  const pendingOrders = myOrders.filter((o) => o.status === "pending").length;
  const processingOrders = myOrders.filter((o) => o.status === "confirmed" || o.status === "packed").length;
  const outForDeliveryOrders = myOrders.filter((o) => o.status === "out_for_delivery").length;
  const deliveredOrders = myOrders.filter((o) => o.status === "delivered").length;
  const paidOrders = myOrders.filter((o) => o.payment === "paid").length;
  
  const totalPurchaseAmount = myOrders.reduce((sum, o) => sum + o.amount, 0);
  const productsPurchasedMonth = myOrders
    .filter((o) => o.orderedAt.startsWith("2026-07"))
    .reduce((sum, o) => sum + o.items.reduce((s, item) => s + item.qty, 0), 0);

  // Recharts Purchase Trend Data
  const getTrendData = () => {
    if (trendRange === "daily") return mockDailyTrend;
    if (trendRange === "weekly") return mockWeeklyTrend;
    if (trendRange === "monthly") return mockMonthlyTrend;
    return mockYearlyTrend;
  };

  // Calculate Most Ordered Products
  const productOrderCounts: Record<string, number> = {};
  myOrders.forEach((order) => {
    order.items.forEach((item) => {
      productOrderCounts[item.productName] = (productOrderCounts[item.productName] || 0) + item.qty;
    });
  });
  
  const mostOrderedProducts = Object.entries(productOrderCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  const handleAddToCart = (prod: any) => {
    const cartKey = "mm_cart";
    const saved = localStorage.getItem(cartKey);
    const cart = saved ? JSON.parse(saved) : [];
    const defaultVariant = prod.variants[0];

    const cartItemId = `${prod.id}_${defaultVariant.qty}`;
    const existing = cart.find((item: any) => item.cartId === cartItemId);
    
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        cartId: cartItemId,
        id: prod.id,
        name: prod.name,
        category: "Dairy",
        price: defaultVariant.price,
        qty: 1,
        variant: defaultVariant.qty,
        image: prod.image,
      });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));
    toast.success(`${prod.name} added to cart!`);
  };

  return (
    <AppShell
      role="company"
      navItems={companyNav}
      title="Company Dashboard"
      breadcrumbs={[
        { label: "Home", to: "/company/dashboard" },
        { label: "Dashboard" },
      ]}
    >
      <div className="space-y-8">
        {/* Welcome Banner */}
        <div className="rounded-3xl bg-gradient-hero p-6 sm:p-8 text-white shadow-soft relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-4 translate-y-4">
            <Sparkles className="h-64 w-64" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold">Welcome back to Milky Man!</h2>
          <p className="text-white/80 text-sm sm:text-base mt-2 max-w-xl">
            Order premium pasteurized milk, butter, cottage cheese, paneer, and curd delivered straight to your commercial outlets.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              onClick={() => navigate({ to: "/company/products" as any })}
              className="rounded-full bg-white hover:bg-white/90 text-primary font-semibold shadow-sm cursor-pointer"
            >
              Order Dairy Stock
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowAdminContact(true)}
              className="rounded-full border-white/40 text-primary hover:bg-white/10 cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Contact Admin Support
            </Button>
          </div>
        </div>

        {/* Dashboard Overview - Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Orders"
            value={totalOrders}
            hint="All placed stock orders"
            icon={ShoppingBag}
          />
          <StatCard
            label="Pending Orders"
            value={pendingOrders}
            hint="Awaiting processing"
            icon={Clock}
            tone="warning"
          />
          <StatCard
            label="Out for Delivery"
            value={outForDeliveryOrders}
            hint="En route to outlets"
            icon={Truck}
            tone="info"
          />
          <StatCard
            label="Delivered Orders"
            value={deliveredOrders}
            hint="Successfully received"
            icon={Check}
            tone="success"
          />
          <StatCard
            label="Paid Orders"
            value={paidOrders}
            hint="Settled payments"
            icon={Wallet}
            tone="success"
          />
          <StatCard
            label="Processing"
            value={processingOrders}
            hint="Confirmed or packed"
            icon={ClipboardList}
            tone="warning"
          />
          <StatCard
            label="Total Value"
            value={`₹${totalPurchaseAmount.toLocaleString()}`}
            hint="Lifetime procurement spend"
            icon={IndianRupee}
          />
          <StatCard
            label="Purchases This Month"
            value={`${productsPurchasedMonth} units`}
            hint="Stock units ordered in July"
            icon={Package}
            tone="info"
          />
        </div>

        {/* Quick Actions Panel */}
        <div>
          <h3 className="font-display text-lg font-bold text-foreground mb-4">Quick Actions</h3>
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            <Button
              variant="outline"
              onClick={() => navigate({ to: "/company/products" as any })}
              className="h-24 rounded-2xl border-border bg-card flex flex-col justify-center gap-2 text-foreground hover:bg-primary/5 hover:border-primary/50 shadow-soft transition-all duration-200 cursor-pointer"
            >
              <Package className="h-6 w-6 text-primary" />
              <span className="text-xs font-semibold">Browse Products</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate({ to: "/company/cart" as any })}
              className="h-24 rounded-2xl border-border bg-card flex flex-col justify-center gap-2 text-foreground hover:bg-primary/5 hover:border-primary/50 shadow-soft transition-all duration-200 cursor-pointer"
            >
              <ShoppingCart className="h-6 w-6 text-primary" />
              <span className="text-xs font-semibold">View Cart</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate({ to: "/company/products" as any })}
              className="h-24 rounded-2xl border-border bg-card flex flex-col justify-center gap-2 text-foreground hover:bg-primary/5 hover:border-primary/50 shadow-soft transition-all duration-200 cursor-pointer"
            >
              <PlusCircle className="h-6 w-6 text-primary" />
              <span className="text-xs font-semibold">Place New Order</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate({ to: "/company/orders" as any })}
              className="h-24 rounded-2xl border-border bg-card flex flex-col justify-center gap-2 text-foreground hover:bg-primary/5 hover:border-primary/50 shadow-soft transition-all duration-200 cursor-pointer"
            >
              <ClipboardList className="h-6 w-6 text-primary" />
              <span className="text-xs font-semibold">View Orders</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate({ to: "/company/profile" as any })}
              className="h-24 rounded-2xl border-border bg-card flex flex-col justify-center gap-2 text-foreground hover:bg-primary/5 hover:border-primary/50 shadow-soft transition-all duration-200 cursor-pointer"
            >
              <User className="h-6 w-6 text-primary" />
              <span className="text-xs font-semibold">Update Profile</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowAdminContact(true)}
              className="h-24 rounded-2xl border-border bg-card flex flex-col justify-center gap-2 text-foreground hover:bg-primary/5 hover:border-primary/50 shadow-soft transition-all duration-200 cursor-pointer"
            >
              <HelpCircle className="h-6 w-6 text-primary" />
              <span className="text-xs font-semibold">Contact Admin</span>
            </Button>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Purchase Trends Chart */}
          <div className="rounded-3xl border border-border bg-card p-5 shadow-soft lg:col-span-2">
            <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h3 className="font-display text-lg font-bold text-foreground">Procurement Purchase Trends</h3>
              </div>
              <div className="flex bg-secondary p-1 rounded-full text-xs">
                {(["daily", "weekly", "monthly", "yearly"] as const).map((range) => (
                  <button
                    key={range}
                    onClick={() => setTrendRange(range)}
                    className={`px-3 py-1 rounded-full capitalize font-semibold transition-all ${
                      trendRange === range
                        ? "bg-white text-primary shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={getTrendData()}>
                  <defs>
                    <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00A859" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#00A859" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="orders" stroke="#00A859" strokeWidth={3} fillOpacity={1} fill="url(#colorOrders)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monthly Spending & Top Products Charts */}
          <div className="rounded-3xl border border-border bg-card p-5 shadow-soft space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="h-5 w-5 text-primary" />
                <h3 className="font-display text-base font-bold text-foreground">Monthly Procurement Spend (INR)</h3>
              </div>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockSpendingData}>
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.1} />
                    <XAxis dataKey="month" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip formatter={(value) => [`₹${value}`, "Spent"]} />
                    <Bar dataKey="spend" fill="#007BFF" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {mostOrderedProducts.length > 0 && (
              <div className="border-t border-border/60 pt-4">
                <h4 className="font-display text-sm font-bold text-foreground mb-3">Most Ordered Products (Units)</h4>
                <div className="h-40 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={mostOrderedProducts}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {mostOrderedProducts.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  
                  <div className="flex flex-col gap-1.5 justify-center max-w-[120px] text-xs">
                    {mostOrderedProducts.map((item, idx) => (
                      <div key={item.name} className="flex items-center gap-1.5 truncate">
                        <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                        <span className="truncate text-[10px] text-muted-foreground font-medium" title={item.name}>{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Latest Products list */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-bold text-foreground">Latest Dairy Products</h3>
            <Link to="/company/products" className="text-xs font-semibold text-primary hover:underline">
              View all products
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {productsList.slice(0, 4).map((p) => {
              const defaultVariant = p.variants[0];
              return (
                <div
                  key={p.id}
                  className="rounded-2xl border border-border bg-card p-4 shadow-soft hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="aspect-square rounded-xl bg-secondary/30 flex items-center justify-center p-3 mb-3">
                    <img src={p.image} alt={p.name} className="max-h-full object-contain" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-foreground truncate">{p.name}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">Price: ₹{defaultVariant.price} / {defaultVariant.qty}</p>
                  </div>
                  <Button
                    onClick={() => handleAddToCart(p)}
                    className="w-full mt-3 rounded-full text-xs h-9 bg-primary hover:bg-primary-glow text-white font-semibold cursor-pointer"
                  >
                    Add to Cart
                  </Button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent orders */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-foreground">Recent Orders</h3>
            <Link to="/company/orders" className="text-xs font-semibold text-primary hover:underline">
              View all orders
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-border/60 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3">Order Number</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {myOrders.slice(0, 5).map((o) => (
                  <tr key={o.id} className="hover:bg-secondary/10 transition-colors">
                    <td className="py-3.5 font-bold">{o.number}</td>
                    <td className="py-3.5 text-muted-foreground">{o.orderedAt}</td>
                    <td className="py-3.5 font-semibold text-primary">₹{o.amount.toLocaleString()}</td>
                    <td className="py-3.5">
                      <StatusBadge status={o.status} />
                    </td>
                    <td className="py-3.5">
                      <Badge
                        className={
                          o.payment === "paid"
                            ? "bg-success/15 text-success border border-success/20 font-semibold"
                            : "bg-muted text-muted-foreground font-semibold"
                        }
                      >
                        {o.payment}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Admin Contact Dialog */}
      <Dialog open={showAdminContact} onOpenChange={setShowAdminContact}>
        <DialogContent className="rounded-3xl p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-primary">Contact Admin Support</DialogTitle>
            <DialogDescription className="text-sm">
              Connect with our operational support desk regarding shipping schedules or invoice clearances.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 my-4 text-sm text-foreground">
            <div className="bg-secondary/40 p-4 rounded-2xl border border-border/60 space-y-3">
              <div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Support Hotline</span>
                <p className="font-semibold text-primary mt-0.5">+91 98765 43210</p>
              </div>
              <div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Operational Email</span>
                <p className="font-semibold text-primary mt-0.5">ops@milkyman.in</p>
              </div>
              <div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Office Hours</span>
                <p className="font-semibold text-foreground mt-0.5">Mon - Sat: 5:00 AM to 6:00 PM</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground italic">
              *Daily deliveries depart between 5:30 AM and 8:00 AM. For urgent dispatch redirections, please contact your assigned delivery agent directly.
            </p>
          </div>

          <DialogFooter>
            <Button
              type="button"
              className="w-full rounded-full bg-primary hover:bg-primary-glow text-white"
              onClick={() => setShowAdminContact(false)}
            >
              Got it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
