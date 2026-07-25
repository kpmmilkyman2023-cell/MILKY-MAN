import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Search, Calendar, History, ArrowRight, IndianRupee } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { companyNav } from "@/lib/navigation";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { orders as initialOrders, type Order } from "@/lib/mock-data";

import { api } from "@/lib/api-client";

export const Route = createFileRoute("/company/order-history")({
  head: () => ({ meta: [{ title: "Order History — D+ Milky Man" }] }),
  component: CompanyOrderHistoryPage,
});

function CompanyOrderHistoryPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [startDate, setStartDate] = useState("");

  useEffect(() => {
    const refreshData = async () => {
      const data = await api.getOrders();
      setOrders(data);
    };
    refreshData();
  }, []);

  // Filter completed/delivered orders for company c1
  const historyOrders = orders.filter(
    (o) => o.companyId === "c1" && (o.status === "delivered" || o.payment === "paid")
  );

  const filteredHistory = historyOrders.filter((order) => {
    const matchesSearch = order.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.some((item) => item.productName.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDate = !startDate || order.orderedAt === startDate;
    return matchesSearch && matchesDate;
  });

  const totalSpent = historyOrders.reduce((sum, o) => sum + o.amount, 0);

  return (
    <AppShell
      role="company"
      navItems={companyNav}
      title="Order History"
      breadcrumbs={[
        { label: "Home", to: "/company/dashboard" },
        { label: "History" },
      ]}
    >
      <div className="space-y-6">
        {/* Summary Card */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex items-start justify-between rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Past Orders</p>
              <p className="mt-2 font-display text-3xl font-extrabold text-foreground">{historyOrders.length}</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <History className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-start justify-between rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Purchase Amount</p>
              <p className="mt-2 font-display text-3xl font-extrabold text-primary">₹{totalSpent.toLocaleString()}</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-success/10 text-success">
              <IndianRupee className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="grid gap-4 sm:grid-cols-2 rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="space-y-2">
            <Label htmlFor="search">Search Past Orders</Label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Order # or product name..."
                className="pl-9 rounded-xl"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Filter by Purchase Date</Label>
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

        {/* History Table */}
        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-secondary/40 text-xs font-bold uppercase tracking-wider text-muted-foreground border-b border-border">
                <tr>
                  <th className="px-6 py-4">Order Number</th>
                  <th className="px-6 py-4">Purchase Date</th>
                  <th className="px-6 py-4">Products Ordered</th>
                  <th className="px-6 py-4 text-right">Total Amount</th>
                  <th className="px-6 py-4 text-center">Delivery Date</th>
                  <th className="px-6 py-4 text-center">Payment status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filteredHistory.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                      No completed orders found in history.
                    </td>
                  </tr>
                ) : (
                  filteredHistory.map((order) => (
                    <tr key={order.id} className="hover:bg-secondary/20 transition-colors">
                      <td className="px-6 py-4 font-bold text-foreground">{order.number}</td>
                      <td className="px-6 py-4 text-muted-foreground">{order.orderedAt}</td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-foreground max-w-[300px] truncate">
                          {order.items.map((i) => `${i.productName} (x${i.qty})`).join(", ")}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-primary">₹{order.amount.toLocaleString()}</td>
                      <td className="px-6 py-4 text-center text-muted-foreground">
                        {order.status === "delivered" ? order.orderedAt : "Pending delivery"}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Badge className="bg-success/15 text-success border border-success/30 rounded-full font-semibold px-2.5 py-0.5">
                          {order.payment === "paid" ? "Paid" : "Settled"}
                        </Badge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
