import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { adminNav } from "@/lib/navigation";
import { StatusBadge } from "./admin.dashboard";
import { orders as initialOrders, companies as initialCompanies } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ClipboardList, CheckCircle2, CreditCard, FileText, Filter } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api-client";
import { InvoiceModal } from "@/components/invoice-modal";

export const Route = createFileRoute("/admin/orders")({
  head: () => ({ meta: [{ title: "Manage Orders — D+ Milky Man" }] }),
  component: AdminOrders,
});

function AdminOrders() {
  const [list, setList] = useState<any[]>([]);
  const [companiesList, setCompaniesList] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<any>(null);

  const refreshList = async () => {
    const data = await api.getOrders();
    setList(data);
    const savedComp = localStorage.getItem("mm_companies");
    setCompaniesList(savedComp ? JSON.parse(savedComp) : initialCompanies);
  };

  useEffect(() => {
    refreshList();
  }, []);

  const filtered = list.filter((o) => {
    const matchesSearch =
      o.number.toLowerCase().includes(search.toLowerCase()) ||
      o.companyName.toLowerCase().includes(search.toLowerCase());
    const matchesPayment = paymentFilter === "all" || o.payment === paymentFilter;
    const matchesStatus = statusFilter === "all" || o.status === statusFilter;
    return matchesSearch && matchesPayment && matchesStatus;
  });

  const advanceStatus = async (id: string, currentStatus: string) => {
    const statuses: ("pending" | "confirmed" | "packed" | "out_for_delivery" | "delivered")[] = [
      "pending", "confirmed", "packed", "out_for_delivery", "delivered"
    ];
    const currentIndex = statuses.indexOf(currentStatus as any);
    if (currentIndex < statuses.length - 1) {
      const nextStatus = statuses[currentIndex + 1];
      const orderItem = list.find(o => o.id === id);
      if (!orderItem) return;
      await api.updateOrderStatus(id, nextStatus, orderItem.payment);
      await refreshList();
      toast.success(`Order status updated to ${nextStatus.replace(/_/g, " ")}`);
    }
  };

  const togglePayment = async (id: string) => {
    const orderItem = list.find(o => o.id === id);
    if (!orderItem) return;
    const nextPayment = orderItem.payment === "paid" ? "unpaid" : "paid";
    await api.updateOrderStatus(id, orderItem.status, nextPayment);
    await refreshList();
    toast.success(`Payment status changed to ${nextPayment.toUpperCase()}`);
  };

  const getCompanyForOrder = (companyId: string) => {
    return companiesList.find(c => c.id === companyId);
  };

  return (
    <AppShell
      role="admin"
      navItems={adminNav}
      title="Orders"
      breadcrumbs={[
        { label: "Admin", to: "/admin/dashboard" },
        { label: "Orders" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-card p-4 rounded-2xl border border-border">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search order number, company..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3">
            {/* Payment Filter */}
            <div className="flex items-center gap-1.5 text-xs font-semibold">
              <Filter className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Payment:</span>
              <select
                value={paymentFilter}
                onChange={(e) => setPaymentFilter(e.target.value)}
                className="h-9 rounded-xl border border-border bg-background px-3 text-xs focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Payments</option>
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1.5 text-xs font-semibold">
              <span>Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-9 rounded-xl border border-border bg-background px-3 text-xs focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="packed">Packed</option>
                <option value="out_for_delivery">Out for Delivery</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order #</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Ordered At</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment Status</TableHead>
                <TableHead>Order Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <ClipboardList className="h-8 w-8 text-muted-foreground/55" />
                      <p>No orders found.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="font-semibold">{o.number}</TableCell>
                    <TableCell>{o.companyName}</TableCell>
                    <TableCell>{o.orderedAt}</TableCell>
                    <TableCell className="font-medium">₹{o.amount.toLocaleString()}</TableCell>
                    <TableCell>
                      <button
                        onClick={() => togglePayment(o.id)}
                        className="hover:opacity-80 transition-opacity"
                        title="Click to toggle payment status (Paid / Unpaid)"
                      >
                        <Badge
                          variant={o.payment === "paid" ? "default" : "secondary"}
                          className={o.payment === "paid" ? "bg-emerald-600 text-white font-bold" : "bg-amber-100 text-amber-800 border border-amber-300 font-bold"}
                        >
                          {o.payment.toUpperCase()}
                        </Badge>
                      </button>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={o.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Send / View Invoice Option */}
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 border-emerald-500/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 gap-1 font-semibold"
                          onClick={() => setSelectedInvoiceOrder(o)}
                          title="Generate Tax Invoice"
                        >
                          <FileText className="h-3.5 w-3.5" /> Invoice
                        </Button>

                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 border-emerald-600/40 bg-emerald-600/10 text-emerald-800 hover:bg-emerald-600/20 gap-1 font-semibold"
                          onClick={() => {
                            const text = encodeURIComponent(
                              `*TAX INVOICE - MILKY MAN*\n` +
                              `Invoice No: ${o.number}\n` +
                              `Customer: ${o.companyName}\n` +
                              `Ordered At: ${o.orderedAt}\n` +
                              `Total Amount: ₹${o.amount.toLocaleString()}\n` +
                              `Payment Status: ${o.payment.toUpperCase()}\n\n` +
                              `Thank you for doing business with Milky Man!`
                            );
                            window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
                          }}
                          title="Send Invoice summary via WhatsApp"
                        >
                          <span className="text-emerald-700 font-bold">WA</span> Send
                        </Button>


                        {o.status !== "delivered" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 border-primary/20 hover:bg-primary/10 gap-1"
                            onClick={() => advanceStatus(o.id, o.status)}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" /> Next Status
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 hover:bg-muted"
                          onClick={() => togglePayment(o.id)}
                          title="Toggle Payment Status"
                        >
                          <CreditCard className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Tax Invoice Modal */}
      {selectedInvoiceOrder && (
        <InvoiceModal
          order={selectedInvoiceOrder}
          company={getCompanyForOrder(selectedInvoiceOrder.companyId)}
          onClose={() => setSelectedInvoiceOrder(null)}
        />
      )}
    </AppShell>
  );
}

