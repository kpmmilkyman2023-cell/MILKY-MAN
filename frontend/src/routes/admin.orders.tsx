import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { adminNav } from "@/lib/navigation";
import { StatusBadge } from "./admin.dashboard";
import { orders as initialOrders } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ClipboardList, CheckCircle2, CreditCard } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api-client";

export const Route = createFileRoute("/admin/orders")({
  head: () => ({ meta: [{ title: "Manage Orders — D+ Milky Man" }] }),
  component: AdminOrders,
});

function AdminOrders() {
  const [list, setList] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const refreshList = async () => {
    const data = await api.getOrders();
    setList(data);
  };

  useEffect(() => {
    refreshList();
  }, []);

  const filtered = list.filter(
    (o) =>
      o.number.toLowerCase().includes(search.toLowerCase()) ||
      o.companyName.toLowerCase().includes(search.toLowerCase())
  );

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
    toast.success("Payment status toggled successfully");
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
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search order number, company..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="text-sm text-muted-foreground">
            Total {filtered.length} orders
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
                <TableHead>Payment</TableHead>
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
                        title="Click to toggle payment status"
                      >
                        <Badge
                          variant={o.payment === "paid" ? "default" : "secondary"}
                          className={o.payment === "paid" ? "bg-success text-success-foreground" : ""}
                        >
                          {o.payment}
                        </Badge>
                      </button>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={o.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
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
                          title="Toggle Payment"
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
    </AppShell>
  );
}
