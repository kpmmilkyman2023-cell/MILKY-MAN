import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { adminNav } from "@/lib/navigation";
import { companies as initialCompanies } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Check, X, ShieldAlert, Building2 } from "lucide-react";
import { CompanyStatusBadge } from "./admin.dashboard";
import { toast } from "sonner";

import { useEffect } from "react";

export const Route = createFileRoute("/admin/companies")({
  head: () => ({ meta: [{ title: "Manage Companies — D+ Milky Man" }] }),
  component: AdminCompanies,
});

function AdminCompanies() {
  const [list, setList] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("mm_companies");
    if (saved) {
      setList(JSON.parse(saved));
    } else {
      setList(initialCompanies);
      localStorage.setItem("mm_companies", JSON.stringify(initialCompanies));
    }
  }, []);

  const handleStatusChange = (id: string, newStatus: "approved" | "rejected" | "inactive") => {
    const updated = list.map(c => c.id === id ? { ...c, status: newStatus } : c);
    setList(updated);
    localStorage.setItem("mm_companies", JSON.stringify(updated));
    toast.success(`Company status updated to ${newStatus}`);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete company "${name}"?`)) {
      const updated = list.filter(c => c.id !== id);
      setList(updated);
      localStorage.setItem("mm_companies", JSON.stringify(updated));
      toast.success(`Company "${name}" deleted successfully`);
    }
  };

  const filtered = list.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.owner.toLowerCase().includes(search.toLowerCase()) ||
      c.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell
      role="admin"
      navItems={adminNav}
      title="Companies"
      breadcrumbs={[
        { label: "Admin", to: "/admin/dashboard" },
        { label: "Companies" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search companies, owners, locations..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="text-sm text-muted-foreground">
            Showing {filtered.length} of {list.length} companies
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Registered</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <Building2 className="h-8 w-8 text-muted-foreground/55" />
                      <p>No companies found matching search criteria.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-semibold">{c.name}</TableCell>
                    <TableCell>{c.owner}</TableCell>
                    <TableCell>{c.location}</TableCell>
                    <TableCell>{c.email}</TableCell>
                    <TableCell>{c.registeredAt}</TableCell>
                    <TableCell>
                      <CompanyStatusBadge status={c.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {c.status === "pending" && (
                          <>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 border-success/30 bg-success/5 text-success hover:bg-success/20"
                              onClick={() => handleStatusChange(c.id, "approved")}
                            >
                              <Check className="mr-1 h-4 w-4" /> Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 border-destructive/30 bg-destructive/5 text-destructive hover:bg-destructive/20"
                              onClick={() => handleStatusChange(c.id, "rejected")}
                            >
                              <X className="mr-1 h-4 w-4" /> Reject
                            </Button>
                          </>
                        )}
                        {c.status === "approved" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 border-muted text-muted-foreground hover:bg-muted/50"
                            onClick={() => handleStatusChange(c.id, "inactive")}
                          >
                            Deactivate
                          </Button>
                        )}
                        {c.status !== "pending" && c.status !== "approved" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 border-primary/30 bg-primary/5 text-primary hover:bg-primary/20"
                            onClick={() => handleStatusChange(c.id, "approved")}
                          >
                            Activate
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="destructive"
                          className="h-8 px-2"
                          title="Delete Company"
                          onClick={() => handleDelete(c.id, c.name)}
                        >
                          Delete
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

