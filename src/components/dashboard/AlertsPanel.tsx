import { AlertTriangle, Clock, FileWarning, ShieldAlert, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface Alert {
  id: string;
  type: "urgent" | "warning" | "info";
  title: string;
  description: string;
  time: string;
  icon: React.ElementType;
}

const alerts: Alert[] = [
  {
    id: "1",
    type: "urgent",
    title: "Pending KYC Approvals",
    description: "12 artisans awaiting verification",
    time: "2 min ago",
    icon: Clock,
  },
  {
    id: "2",
    type: "warning",
    title: "Suspicious Activity Detected",
    description: "Unusual transaction pattern from seller #2847",
    time: "15 min ago",
    icon: ShieldAlert,
  },
  {
    id: "3",
    type: "info",
    title: "Low Stock Alert",
    description: "Pottery category below threshold in District 4",
    time: "1 hour ago",
    icon: TrendingDown,
  },
  {
    id: "4",
    type: "warning",
    title: "Flagged Product Listing",
    description: "3 products flagged for review",
    time: "2 hours ago",
    icon: FileWarning,
  },
];

export function AlertsPanel() {
  return (
    <div className="rounded-xl bg-card p-6 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-card-foreground">
          Alerts & Notifications
        </h3>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground">
          {alerts.length}
        </span>
      </div>
      <div className="space-y-3">
        {alerts.map((alert, index) => (
          <div
            key={alert.id}
            className={cn(
              "flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted/50 cursor-pointer animate-fade-in",
              alert.type === "urgent" && "bg-destructive/5 border-l-2 border-destructive",
              alert.type === "warning" && "bg-warning/5 border-l-2 border-warning",
              alert.type === "info" && "bg-info/5 border-l-2 border-info"
            )}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                alert.type === "urgent" && "bg-destructive/10 text-destructive",
                alert.type === "warning" && "bg-warning/10 text-warning",
                alert.type === "info" && "bg-info/10 text-info"
              )}
            >
              <alert.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-card-foreground truncate">
                {alert.title}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {alert.description}
              </p>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {alert.time}
            </span>
          </div>
        ))}
      </div>
      <button className="mt-4 w-full rounded-lg bg-muted py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/80">
        View All Alerts
      </button>
    </div>
  );
}
