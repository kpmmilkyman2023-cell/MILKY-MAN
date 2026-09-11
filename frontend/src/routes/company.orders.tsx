import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Search, Filter, Calendar, ClipboardList, FileText } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { companyNav } from "@/lib/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StatusBadge } from "@/routes/admin.dashboard";
import { orders as initialOrders, type Order } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api-client";
import { InvoiceModal } from "@/components/invoice-modal";

export const Route = createFileRoute("/company/orders")({
  head: () => ({ meta: [{ title: "My Orders — D+ Milky Man" }] }),
  component: CompanyOrdersPage,
});

function CompanyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedPayment, setSelectedPayment] = useState<string>("all");
  const [startDate, setStartDate] = useState("");
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<any>(null);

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
    const matchesPayment = selectedPayment === "all" || order.payment === selectedPayment;
    const matchesDate = !startDate || order.orderedAt === startDate;
    return matchesSearch && matchesStatus && matchesPayment && matchesDate;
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
        <div className="grid gap-4 sm:grid-cols-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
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
            <Label htmlFor="status">Order Status</Label>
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
            <Label htmlFor="payment">Payment Status</Label>
            <div className="relative">
              <select
                id="payment"
                value={selectedPayment}
                onChange={(e) => setSelectedPayment(e.target.value)}
                className="w-full h-10 px-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Payments</option>
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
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
                  <th className="px-6 py-4 text-right">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-muted-foreground">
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
                              "rounded-full font-semibold px-2.5 py-0.5 uppercase text-xs",
                              order.payment === "paid"
                                ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-bold"
                                : "bg-amber-500/10 text-amber-600 border border-amber-500/20 font-bold"
                            )}
                          >
                            {order.payment === "paid" ? "Paid" : "Unpaid"}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                          {order.status === "delivered" || order.invoiceSent ? (
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 border-emerald-600/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 gap-1 text-xs font-semibold"
                              onClick={() => setSelectedInvoiceOrder(order)}
                            >
                              <FileText className="h-3.5 w-3.5" /> Invoice
                            </Button>
                          ) : (
                            <span className="text-xs text-muted-foreground italic" title="Invoice generated upon delivery by Admin">
                              Pending Delivery
                            </span>
                          )}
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


      {/* Tax Invoice Modal */}
      {selectedInvoiceOrder && (
        <InvoiceModal
          order={selectedInvoiceOrder}
          company={{ name: "FreshMart Retail", owner: "Rajesh Kumar", location: "Mumbai, MH", email: "raj@freshmart.in" }}
          onClose={() => setSelectedInvoiceOrder(null)}
        />
      )}
    </AppShell>
  );
}

