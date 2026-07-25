import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Bell, Check, Trash2, MailOpen, Mail } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { companyNav } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { initialNotifications, type Notification } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/company/notifications")({
  head: () => ({ meta: [{ title: "Notifications — D+ Milky Man" }] }),
  component: CompanyNotificationsPage,
});

function CompanyNotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("mm_notifications");
    if (saved) {
      setNotifications(JSON.parse(saved));
    } else {
      setNotifications(initialNotifications);
      localStorage.setItem("mm_notifications", JSON.stringify(initialNotifications));
    }
  }, []);

  const saveNotifications = (newNotifs: Notification[]) => {
    setNotifications(newNotifs);
    localStorage.setItem("mm_notifications", JSON.stringify(newNotifs));
  };

  const handleMarkAsRead = (id: string) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    saveNotifications(updated);
    toast.success("Notification marked as read");
  };

  const handleMarkAllRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    saveNotifications(updated);
    toast.success("All notifications marked as read");
  };

  const handleDelete = (id: string) => {
    const updated = notifications.filter((n) => n.id !== id);
    saveNotifications(updated);
    toast.success("Notification deleted");
  };

  return (
    <AppShell
      role="company"
      navItems={companyNav}
      title="Notifications"
      breadcrumbs={[
        { label: "Home", to: "/company/dashboard" },
        { label: "Notifications" },
      ]}
    >
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold text-muted-foreground">
            {notifications.filter((n) => !n.read).length} unread notifications
          </span>
          {notifications.some((n) => !n.read) && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleMarkAllRead}
              className="rounded-full text-xs hover:bg-secondary cursor-pointer"
            >
              <Check className="h-4 w-4 mr-1.5" />
              Mark all as read
            </Button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="text-center rounded-3xl border border-dashed border-border p-12 bg-card shadow-soft">
            <Bell className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
            <h3 className="font-semibold text-lg">All caught up!</h3>
            <p className="text-sm text-muted-foreground mt-1">
              You have no notifications at this time.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className={cn(
                  "flex items-start justify-between rounded-2xl border p-5 shadow-soft transition-all duration-200",
                  notif.read
                    ? "bg-card border-border/60 opacity-75"
                    : "bg-gradient-mint border-primary/20 hover:border-primary/45"
                )}
              >
                <div className="flex gap-4">
                  <div className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                    notif.read ? "bg-secondary text-muted-foreground" : "bg-primary/10 text-primary"
                  )}>
                    {notif.read ? <MailOpen className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
                  </div>
                  <div>
                    <h4 className={cn(
                      "font-semibold text-sm",
                      notif.read ? "text-muted-foreground" : "text-foreground font-bold"
                    )}>
                      {notif.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">{notif.message}</p>
                    <span className="text-[10px] font-semibold text-muted-foreground/60 block mt-2">
                      {notif.createdAt}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {!notif.read && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full hover:bg-primary/10 hover:text-primary h-8 w-8 cursor-pointer"
                      onClick={() => handleMarkAsRead(notif.id)}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full hover:bg-destructive/10 hover:text-destructive h-8 w-8 cursor-pointer"
                    onClick={() => handleDelete(notif.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
