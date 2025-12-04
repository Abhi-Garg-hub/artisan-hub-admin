import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface District {
  id: string;
  name: string;
  artisans: number;
  orders: number;
  revenue: string;
  trend: "up" | "down" | "stable";
}

const districts: District[] = [
  { id: "1", name: "District North", artisans: 245, orders: 1240, revenue: "₹4.2L", trend: "up" },
  { id: "2", name: "District South", artisans: 189, orders: 890, revenue: "₹3.1L", trend: "up" },
  { id: "3", name: "District East", artisans: 156, orders: 720, revenue: "₹2.4L", trend: "stable" },
  { id: "4", name: "District West", artisans: 198, orders: 1050, revenue: "₹3.8L", trend: "up" },
  { id: "5", name: "District Central", artisans: 312, orders: 1680, revenue: "₹5.9L", trend: "down" },
];

export function DistrictMap() {
  return (
    <div className="rounded-xl bg-card p-6 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold text-card-foreground">
            District Activity
          </h3>
          <p className="text-sm text-muted-foreground">Regional distribution</p>
        </div>
        <button className="text-sm font-medium text-primary hover:underline">
          View Map
        </button>
      </div>
      <div className="space-y-3">
        {districts.map((district, index) => (
          <div
            key={district.id}
            className="flex items-center gap-4 rounded-lg bg-muted/30 p-3 transition-colors hover:bg-muted/50 cursor-pointer animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-card-foreground">
                {district.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {district.artisans} artisans • {district.orders} orders
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-card-foreground">
                {district.revenue}
              </p>
              <p
                className={cn(
                  "text-xs font-medium",
                  district.trend === "up" && "text-success",
                  district.trend === "down" && "text-destructive",
                  district.trend === "stable" && "text-muted-foreground"
                )}
              >
                {district.trend === "up" && "↑ Growing"}
                {district.trend === "down" && "↓ Declining"}
                {district.trend === "stable" && "→ Stable"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
