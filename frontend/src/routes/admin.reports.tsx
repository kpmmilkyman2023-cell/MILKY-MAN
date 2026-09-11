import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { adminNav } from "@/lib/navigation";
import { useState, useEffect } from "react";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BarChart3, TrendingUp, DollarSign, Package, Download, Calendar } from "lucide-react";
import { api } from "@/lib/api-client";

export const Route = createFileRoute("/admin/reports")({
  head: () => ({ meta: [{ title: "Reports & Analytics — D+ Milky Man" }] }),
  component: AdminReports,
});

function AdminReports() {
  const [timeframe, setTimeframe] = useState<"weekly" | "monthly" | "yearly" | "custom">("weekly");
  const [ordersList, setOrdersList] = useState<any[]>([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const refreshData = async () => {
    const data = await api.getOrders();
    setOrdersList(data);
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Dynamically compute sales & revenue based on ordersList and filters
  const getDynamicData = () => {
    // Filter orders by date range
    const filteredOrders = ordersList.filter((o) => {
      if (!o.orderedAt) return true;
      const dateStr = o.orderedAt.split("T")[0];
      if (startDate && dateStr < startDate) return false;
      if (endDate && dateStr > endDate) return false;
      return true;
    });

    if (timeframe === "weekly") {
      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const salesMap: Record<string, number> = {};
      const revenueMap: Record<string, number> = {};
      days.forEach(d => { salesMap[d] = 0; revenueMap[d] = 0; });

      filteredOrders.forEach((o) => {
        const date = new Date(o.orderedAt);
        const dayIdx = date.getDay(); 
        const dayName = days[dayIdx === 0 ? 6 : dayIdx - 1];
        const totalQty = o.items ? o.items.reduce((acc: number, item: any) => acc + item.qty, 0) : 0;
        salesMap[dayName] = (salesMap[dayName] || 0) + totalQty;
        revenueMap[dayName] = (revenueMap[dayName] || 0) + o.amount;
      });

      return {
        sales: days.map(d => ({ label: d, sales: salesMap[d] || 0 })),
        revenue: days.map(d => ({ label: d, revenue: revenueMap[d] || 0 }))
      };
    } else if (timeframe === "monthly") {
      const weeks = ["Week 1", "Week 2", "Week 3", "Week 4"];
      const salesMap: Record<string, number> = {};
      const revenueMap: Record<string, number> = {};
      weeks.forEach(w => { salesMap[w] = 0; revenueMap[w] = 0; });

      filteredOrders.forEach((o) => {
        const date = new Date(o.orderedAt);
        const dayOfMonth = date.getDate();
        let weekName = "Week 1";
        if (dayOfMonth > 7 && dayOfMonth <= 14) weekName = "Week 2";
        else if (dayOfMonth > 14 && dayOfMonth <= 21) weekName = "Week 3";
        else if (dayOfMonth > 21) weekName = "Week 4";
        const totalQty = o.items ? o.items.reduce((acc: number, item: any) => acc + item.qty, 0) : 0;
        salesMap[weekName] = (salesMap[weekName] || 0) + totalQty;
        revenueMap[weekName] = (revenueMap[weekName] || 0) + o.amount;
      });

      return {
        sales: weeks.map(w => ({ label: w, sales: salesMap[w] || 0 })),
        revenue: weeks.map(w => ({ label: w, revenue: revenueMap[w] || 0 }))
      };
    } else {
      // yearly or custom date range list of months
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const salesMap: Record<string, number> = {};
      const revenueMap: Record<string, number> = {};
      months.forEach(m => { salesMap[m] = 0; revenueMap[m] = 0; });

      filteredOrders.forEach((o) => {
        const date = new Date(o.orderedAt);
        const monthName = months[date.getMonth()];
        const totalQty = o.items ? o.items.reduce((acc: number, item: any) => acc + item.qty, 0) : 0;
        salesMap[monthName] = (salesMap[monthName] || 0) + totalQty;
        revenueMap[monthName] = (revenueMap[monthName] || 0) + o.amount;
      });

      return {
        sales: months.map(m => ({ label: m, sales: salesMap[m] || 0 })),
        revenue: months.map(m => ({ label: m, revenue: revenueMap[m] || 0 }))
      };
    }
  };

  const getTopProducts = () => {
    const counts: Record<string, number> = {};
    const filteredOrders = ordersList.filter((o) => {
      if (!o.orderedAt) return true;
      const dateStr = o.orderedAt.split("T")[0];
      if (startDate && dateStr < startDate) return false;
      if (endDate && dateStr > endDate) return false;
      return true;
    });

    filteredOrders.forEach((o) => {
      if (o.items) {
        o.items.forEach((i: any) => {
          counts[i.productName] = (counts[i.productName] || 0) + i.qty;
        });
      }
    });

    const list = Object.entries(counts).map(([name, sold]) => ({ name, sold }));
    list.sort((a, b) => b.sold - a.sold);
    
    if (list.length === 0) {
      return [
        { name: "Full Cream Milk", sold: 0 },
        { name: "Toned Milk", sold: 0 },
        { name: "Pure Cow Ghee", sold: 0 },
        { name: "Fresh Paneer", sold: 0 },
        { name: "Thick Curd", sold: 0 },
      ];
    }
    return list.slice(0, 5);
  };

  const currentData = getDynamicData();
  const currentTopProducts = getTopProducts();

  const handleDownload = () => {
    const filteredOrders = ordersList.filter((o) => {
      if (!o.orderedAt) return true;
      const dateStr = o.orderedAt.split("T")[0];
      if (startDate && dateStr < startDate) return false;
      if (endDate && dateStr > endDate) return false;
      return true;
    });

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Order Number,Date,Company,Total Items Count,Amount (INR),Status,Payment\n";

    filteredOrders.forEach((o) => {
      const itemsCount = o.items ? o.items.reduce((acc: number, item: any) => acc + item.qty, 0) : 0;
      const row = `"${o.number}","${o.orderedAt}","${o.companyName || 'Company'}",${itemsCount},${o.amount},"${o.status}","${o.payment}"`;
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `milky_man_report_${startDate || 'start'}_to_${endDate || 'end'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AppShell
      role="admin"
      navItems={adminNav}
      title="Reports & Analytics"
      breadcrumbs={[
        { label: "Admin", to: "/admin/dashboard" },
        { label: "Reports" },
      ]}
    >
      <div className="space-y-6">
        {/* Date Filter & Timeframe Controls */}
        <div className="grid gap-4 md:grid-cols-4 bg-card p-5 rounded-2xl border border-border shadow-soft">
          <div className="space-y-1">
            <Label>Timeframe Preset</Label>
            <div className="flex rounded-lg bg-secondary/50 p-1">
              {(["weekly", "monthly", "yearly"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeframe(t)}
                  className={`flex-1 rounded-md py-1.5 text-xs font-semibold uppercase transition-all ${
                    timeframe === t
                      ? "bg-white text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="start">Start Date</Label>
            <div className="relative">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="start"
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setTimeframe("custom");
                }}
                className="pl-9 rounded-xl"
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="end">End Date</Label>
            <div className="relative">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="end"
                type="date"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setTimeframe("custom");
                }}
                className="pl-9 rounded-xl"
              />
            </div>
          </div>

          <div className="flex items-end">
            <Button
              onClick={handleDownload}
              className="w-full bg-primary hover:bg-primary/95 text-white gap-2 rounded-xl h-10 shadow-soft"
            >
              <Download className="h-4 w-4" /> Download CSV Report
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Sales Performance Card */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Sales Volume (Units)
                </h3>
                <p className="text-xs text-muted-foreground">
                  Dynamic unit sales trend
                </p>
              </div>
              <Badge className="bg-primary/10 text-primary capitalize">{timeframe}</Badge>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={currentData.sales}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(var(--border))" }} />
                <Bar dataKey="sales" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue Growth Card */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  Revenue Generated
                </h3>
                <p className="text-xs text-muted-foreground">
                  Total revenue in INR
                </p>
              </div>
              <Badge className="bg-primary/10 text-primary capitalize">{timeframe}</Badge>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={currentData.revenue}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(var(--border))" }} />
                <Line type="monotone" dataKey="revenue" stroke="var(--color-primary)" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Selling Products Card */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="mb-6">
            <h3 className="font-display text-lg font-bold flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              Top Selling Products
            </h3>
            <p className="text-xs text-muted-foreground">Total unit sales ranking</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {currentTopProducts.map((p, idx) => (
              <div
                key={p.name}
                className="bg-secondary/20 p-5 rounded-2xl border border-border text-center space-y-2 hover:shadow-soft transition-shadow"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-primary font-bold text-sm">
                  #{idx + 1}
                </div>
                <h4 className="font-semibold text-sm line-clamp-1">{p.name}</h4>
                <p className="text-2xl font-bold text-primary">{p.sold.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">units sold</p>
              </div>
            ))}
          </div>
        </div>

        {/* Form Submissions Section: Contact Form Messages & Partner Registrations */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Contact Page Submissions */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-foreground">Contact Form Messages</h3>
                <p className="text-xs text-muted-foreground">Submissions from Contact Us page</p>
              </div>
              <Badge variant="outline" className="text-xs font-semibold">
                {(() => {
                  const saved = localStorage.getItem("mm_contact_messages");
                  return saved ? JSON.parse(saved).length : 1;
                })()} Messages
              </Badge>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto divide-y divide-border/60">
              {(() => {
                const saved = localStorage.getItem("mm_contact_messages");
                const msgs = saved ? JSON.parse(saved) : [
                  { id: "m1", name: "Suresh Kumar", email: "suresh@gmail.com", message: "Interested in bulk milk delivery for my restaurant.", submittedAt: "2026-09-11" }
                ];
                return msgs.map((m: any) => (
                  <div key={m.id} className="pt-2 text-xs space-y-1">
                    <div className="flex justify-between font-bold text-slate-800">
                      <span>{m.name} ({m.email})</span>
                      <span className="text-[10px] text-muted-foreground">{m.submittedAt}</span>
                    </div>
                    <p className="text-muted-foreground italic">"{m.message}"</p>
                  </div>
                ));
              })()}
            </div>
          </div>

          {/* Distributor Partner Applications */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-foreground">Distributor Partner Applications</h3>
                <p className="text-xs text-muted-foreground">Submissions from Be a Distributor page</p>
              </div>
              <Badge variant="outline" className="text-xs font-semibold">
                {(() => {
                  const saved = localStorage.getItem("mm_distributor_applications");
                  return saved ? JSON.parse(saved).length : 1;
                })()} Applications
              </Badge>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto divide-y divide-border/60">
              {(() => {
                const saved = localStorage.getItem("mm_distributor_applications");
                const apps = saved ? JSON.parse(saved) : [
                  { id: "d1", name: "Ramesh Patel", shopName: "Patel Dairy & Provisions", phone: "9876543210", email: "ramesh@pateldairy.in", location: "Kancheepuram, TN", submittedAt: "2026-09-11" }
                ];
                return apps.map((a: any) => (
                  <div key={a.id} className="pt-2 text-xs space-y-1">
                    <div className="flex justify-between font-bold text-slate-800">
                      <span>{a.name} — {a.shopName || "Provisions Store"}</span>
                      <span className="text-[10px] text-muted-foreground">{a.submittedAt}</span>
                    </div>
                    <p className="text-muted-foreground">Location: {a.location} | Phone: {a.phone} | Email: {a.email || "N/A"}</p>
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>

      </div>
    </AppShell>
  );
}

