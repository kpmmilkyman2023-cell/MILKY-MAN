import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Search, Filter, Calendar, ClipboardList } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { companyNav } from "@/lib/navigation";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StatusBadge } from "@/routes/admin.dashboard";
import { orders as initialOrders, type Order } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

import { api } from "@/lib/api-client";

export const Route = createFileRoute("/company/orders")({
  head: () => ({ meta: [{ title: "My Orders — D+ Milky Man" }] }),
  component: CompanyOrdersPage,
});

function CompanyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [startDate, setStartDate] = useState("");

  useEffect(() => {
    const refreshData = async () => {
      const data = await api.getOrders();
      setOrders(data);
    };
    refreshData();
  }, []);

  // Filter orders for active company (c1 in demo)
  const myOrders = orders.filter((o) => o.companyId === "c1");

  const filteredOrders = myOrders.filter((order) => {
    const matchesSearch = order.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.some((item) => item.productName.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = selectedStatus === "all" || order.status === selectedStatus;
    const matchesDate = !startDate || order.orderedAt === startDate;
    return matchesSearch && matchesStatus && matchesDate;
  });

  return (
    <AppShell
      role="company"
      navItems={companyNav}
      title="My Orders"
      breadcrumbs={[
        { label: "Home", to: "/company/dashboard" },
        { label: "Orders" },
      ]}
    >
      <div className="space-y-6">
        {/* Filters Panel */}
        <div className="grid gap-4 sm:grid-cols-3 rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="space-y-2">
            <Label htmlFor="search">Search Orders</Label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Order # or item..."
                className="pl-9 rounded-xl"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Filter by Status</Label>
            <div className="relative">
              <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                id="status"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full h-10 pl-9 pr-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="packed">Packed</option>
                <option value="out_for_delivery">Out For Delivery</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Filter by Date</Label>
            <div className="relative">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="pl-9 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-secondary/40 text-xs font-bold uppercase tracking-wider text-muted-foreground border-b border-border">
                <tr>
                  <th className="px-6 py-4">Order Number</th>
                  <th className="px-6 py-4">Order Date</th>
                  <th className="px-6 py-4">Products</th>
                  <th className="px-6 py-4 text-center">Total Qty</th>
                  <th className="px-6 py-4 text-right">Total Amount</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-center">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">
                      <ClipboardList className="h-10 w-10 mx-auto text-muted-foreground/60 mb-2" />
                      <p className="font-semibold text-base">No orders found</p>
                      <p className="text-xs text-muted-foreground/80">Try modifying search tags or filters.</p>
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => {
                    const totalQty = order.items.reduce((s, item) => s + item.qty, 0);
                    return (
                      <tr key={order.id} className="hover:bg-secondary/20 transition-colors">
                        <td className="px-6 py-4 font-bold text-foreground">{order.number}</td>
                        <td className="px-6 py-4 text-muted-foreground">{order.orderedAt}</td>
                        <td className="px-6 py-4">
                          <p className="font-medium text-foreground max-w-[200px] truncate">
                            {order.items.map((i) => `${i.productName} (x${i.qty})`).join(", ")}
                          </p>
                        </td>
                        <td className="px-6 py-4 text-center font-medium">{totalQty}</td>
                        <td className="px-6 py-4 text-right font-bold text-primary">₹{order.amount.toLocaleString()}</td>
                        <td className="px-6 py-4 text-center">
                          <StatusBadge status={order.status} />
                        </td>
                        <td className="px-6 py-4 text-center">
                          <Badge
                            className={cn(
                              "rounded-full font-semibold px-2.5 py-0.5",
                              order.payment === "paid"
                                ? "bg-success/10 text-success border border-success/20"
                                : "bg-warning/10 text-warning border border-warning/20"
                            )}
                          >
                            {order.payment === "paid" ? "Paid" : "Unpaid"}
                          </Badge>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
