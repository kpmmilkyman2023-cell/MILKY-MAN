import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  CheckCircle2,
  Clock,
  FolderTree,
  Package,
  ShoppingBag,
  Truck,
  Wallet,
  IndianRupee,
  LayoutDashboard,
  ClipboardList,
  FileText,
  Settings,
  LogOut,
  BarChart3,
  Users,
} from "lucide-react";
import { useState, useEffect } from "react";
import { api } from "@/lib/api-client";
import { AppShell, StatCard, type NavItem } from "@/components/app-shell";
import { adminNav } from "@/lib/navigation";
import {
  salesTrend,
  revenueTrend,
  topProducts,
  orders as initialOrders,
  companies as initialCompanies,
  categories as initialCategories,
  products as initialProducts,
} from "@/lib/mock-data";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { InvoiceModal } from "@/components/invoice-modal";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({ meta: [{ title: "Admin Dashboard — D+ Milky Man" }] }),
  component: AdminDashboard,
});

function AdminDashboard() {
  const [companiesList, setCompaniesList] = useState<any[]>([]);
  const [categoriesList, setCategoriesList] = useState<any[]>([]);
  const [productsList, setProductsList] = useState<any[]>([]);
  const [ordersList, setOrdersList] = useState<any[]>([]);
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<any>(null);


  useEffect(() => {
    const refreshData = async () => {
      // Seed if empty
      await api.seedInitialDataIfEmpty(initialCategories, initialProducts);
      
      const cats = await api.getCategories();
      setCategoriesList(cats);
      
      const prods = await api.getProducts();
      setProductsList(prods);

      const ords = await api.getOrders();
      setOrdersList(ords);

      const savedCompanies = localStorage.getItem("mm_companies");
      setCompaniesList(savedCompanies ? JSON.parse(savedCompanies) : initialCompanies);
    };
    refreshData();
  }, []);

  const totalCompanies = companiesList.length;
  const pendingCompanies = companiesList.filter((c) => c.status === "pending").length;
  const activeCompanies = companiesList.filter((c) => c.status === "approved").length;
  const categoriesCount = categoriesList.length;
  const productsCount = productsList.length;
  const ordersCount = ordersList.length;
  const deliveredOrdersCount = ordersList.filter((o) => o.status === "delivered").length;
  const paidOrdersCount = ordersList.filter((o) => o.payment === "paid").length;
  const revenue = ordersList
    .filter((o) => o.payment === "paid")
    .reduce((s, o) => s + o.amount, 0);

  const statsObj = {
    totalCompanies,
    pendingCompanies,
    activeCompanies,
    categories: categoriesCount,
    products: productsCount,
    orders: ordersCount,
    deliveredOrders: deliveredOrdersCount,
    revenue,
    paidOrders: paidOrdersCount,
  };

  const s = statsObj;

  // Dynamically calculate salesTrend (weekly)
  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const salesTrendMap: Record<string, number> = {};
  daysOfWeek.forEach(d => salesTrendMap[d] = 0);
  ordersList.forEach(o => {
    if (o.orderedAt) {
      const date = new Date(o.orderedAt);
      const dayIdx = date.getDay();
      const dayName = daysOfWeek[dayIdx === 0 ? 6 : dayIdx - 1];
      const totalQty = o.items ? o.items.reduce((acc: number, item: any) => acc + item.qty, 0) : 0;
      salesTrendMap[dayName] += totalQty;
    }
  });
  const salesTrendData = daysOfWeek.map(day => ({ day, sales: salesTrendMap[day] }));

  // Dynamically calculate revenueTrend (monthly)
  const monthsList = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const revenueTrendMap: Record<string, number> = {};
  monthsList.forEach(m => revenueTrendMap[m] = 0);
  ordersList.forEach(o => {
    if (o.orderedAt && o.payment === "paid") {
      const date = new Date(o.orderedAt);
      const monthName = monthsList[date.getMonth()];
      revenueTrendMap[monthName] += o.amount;
    }
  });
  const revenueTrendData = monthsList.map(month => ({ month, revenue: revenueTrendMap[month] }));

  // Dynamically calculate top selling products
  const productSalesMap: Record<string, number> = {};
  ordersList.forEach(o => {
    if (o.items) {
      o.items.forEach((item: any) => {
        productSalesMap[item.productName] = (productSalesMap[item.productName] || 0) + item.qty;
      });
    }
  });
  let topSellingProducts = Object.entries(productSalesMap).map(([name, sold]) => ({ name, sold }));
  topSellingProducts.sort((a, b) => b.sold - a.sold);
  if (topSellingProducts.length === 0) {
    topSellingProducts = [
      { name: "Full Cream Milk", sold: 0 },
      { name: "Toned Milk", sold: 0 },
      { name: "Pure Cow Ghee", sold: 0 },
      { name: "Fresh Paneer", sold: 0 },
      { name: "Thick Curd", sold: 0 },
    ];
  } else {
    topSellingProducts = topSellingProducts.slice(0, 5);
  }

  return (
    <AppShell
      role="admin"
      navItems={adminNav}
      title="Dashboard"
      breadcrumbs={[
        { label: "Admin", to: "/admin/dashboard" },
        { label: "Dashboard" },
      ]}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Companies"
          value={s.totalCompanies}
          icon={Building2}
        />
        <StatCard
          label="Pending"
          value={s.pendingCompanies}
          icon={Clock}
          tone="warning"
        />
        <StatCard
          label="Active"
          value={s.activeCompanies}
          icon={CheckCircle2}
          tone="success"
        />
        <StatCard
          label="Categories"
          value={s.categories}
          icon={FolderTree}
          tone="info"
        />
        <StatCard label="Products" value={s.products} icon={Package} />
        <StatCard
          label="Orders"
          value={s.orders}
          icon={ShoppingBag}
          tone="info"
        />
        <StatCard
          label="Delivered"
          value={s.deliveredOrders}
          icon={Truck}
          tone="success"
        />
        <StatCard
          label="Revenue"
          value={`₹${(s.revenue / 1000).toFixed(1)}k`}
          icon={IndianRupee}
          tone="primary"
          hint={`${s.paidOrders} paid orders`}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold">
                Sales this week
              </h3>
              <p className="text-xs text-muted-foreground">
                Daily orders trend
              </p>
            </div>
            <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
              Weekly
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={salesTrendData}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="hsl(var(--border))"
              />
              <XAxis
                dataKey="day"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid hsl(var(--border))",
                }}
              />
              <Bar
                dataKey="sales"
                fill="var(--color-primary)"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <h3 className="font-display text-lg font-bold">Revenue trend</h3>
          <p className="text-xs text-muted-foreground">Last 6 months</p>
          <ResponsiveContainer width="100%" height={220} className="mt-2">
            <LineChart data={revenueTrendData}>
              <XAxis
                dataKey="month"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid hsl(var(--border))",
                }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="var(--color-primary)"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft lg:col-span-2">
          <h3 className="mb-4 font-display text-lg font-bold">Latest orders</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead className="text-right">Invoice</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ordersList.slice(0, 5).map((o) => (
                <TableRow key={o.id}>
                  <TableCell className="font-semibold">{o.number}</TableCell>
                  <TableCell>{o.companyName}</TableCell>
                  <TableCell>₹{o.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <StatusBadge status={o.status} />
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={o.payment === "paid" ? "default" : "secondary"}
                      className={
                        o.payment === "paid"
                          ? "bg-success text-success-foreground"
                          : ""
                      }
                    >
                      {o.payment}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 border-emerald-500/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 gap-1 text-xs font-semibold"
                      onClick={() => setSelectedInvoiceOrder(o)}
                    >
                      <FileText className="h-3.5 w-3.5" /> Invoice
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>


        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="mb-3 flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <h3 className="font-display text-lg font-bold">
                Recent registrations
              </h3>
            </div>
            <ul className="space-y-3">
              {companiesList.slice(0, 4).map((c) => (
                <li
                  key={c.id}
                  className="flex items-center justify-between text-sm"
                >
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {c.location}
                    </p>
                  </div>
                  <CompanyStatusBadge status={c.status} />
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="mb-3 flex items-center gap-2">
              <Wallet className="h-4 w-4 text-primary" />
              <h3 className="font-display text-lg font-bold">Top selling</h3>
            </div>
            <ul className="space-y-2">
              {topSellingProducts.map((p) => (
                <li
                  key={p.name}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="font-medium">{p.name}</span>
                  <span className="text-muted-foreground">{p.sold} units</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Tax Invoice Modal */}
      {selectedInvoiceOrder && (
        <InvoiceModal
          order={selectedInvoiceOrder}
          company={companiesList.find(c => c.id === selectedInvoiceOrder.companyId)}
          onClose={() => setSelectedInvoiceOrder(null)}
        />
      )}
    </AppShell>
  );
}


export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending: "bg-warning/20 text-warning-foreground",
    confirmed: "bg-info/15 text-info",
    packed: "bg-accent text-accent-foreground",
    out_for_delivery: "bg-primary/15 text-primary",
    delivered: "bg-success/20 text-success",
  };
  return (
    <Badge className={`${map[status] ?? ""} hover:opacity-90 capitalize`}>
      {status.replace(/_/g, " ")}
    </Badge>
  );
}

export function CompanyStatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending: "bg-warning/20 text-warning-foreground",
    approved: "bg-success/20 text-success",
    rejected: "bg-destructive/15 text-destructive",
    inactive: "bg-muted text-muted-foreground",
  };
  return (
    <Badge className={`${map[status] ?? ""} hover:opacity-90 capitalize`}>
      {status}
    </Badge>
  );
}

export { LogOut }; // silence unused
