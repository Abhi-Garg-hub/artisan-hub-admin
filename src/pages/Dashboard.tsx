import { Users, Package, ShoppingCart, IndianRupee, AlertTriangle, TrendingUp } from "lucide-react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { AlertsPanel } from "@/components/dashboard/AlertsPanel";
import { CategoryChart } from "@/components/dashboard/CategoryChart";
import { DistrictMap } from "@/components/dashboard/DistrictMap";

const stats = [
  {
    title: "Active Artisans",
    value: "1,284",
    change: "+12% from last month",
    changeType: "positive" as const,
    icon: Users,
    iconClassName: "gradient-primary",
  },
  {
    title: "Listed Crafts",
    value: "8,542",
    change: "+8% from last month",
    changeType: "positive" as const,
    icon: Package,
    iconClassName: "gradient-accent",
  },
  {
    title: "Daily Orders",
    value: "342",
    change: "+23% from yesterday",
    changeType: "positive" as const,
    icon: ShoppingCart,
    iconClassName: "gradient-success",
  },
  {
    title: "Monthly Revenue",
    value: "₹24.8L",
    change: "+18% from last month",
    changeType: "positive" as const,
    icon: IndianRupee,
    iconClassName: "bg-chart-5",
  },
  {
    title: "Flagged Issues",
    value: "18",
    change: "-5 from last week",
    changeType: "positive" as const,
    icon: AlertTriangle,
    iconClassName: "bg-destructive",
  },
  {
    title: "Growth Rate",
    value: "15.2%",
    change: "Quarter over quarter",
    changeType: "neutral" as const,
    icon: TrendingUp,
    iconClassName: "bg-info",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">
          Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Welcome back! Here's an overview of your marketplace activity.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <StatsCard {...stat} />
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <SalesChart />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: "250ms" }}>
          <CategoryChart />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="animate-slide-up" style={{ animationDelay: "300ms" }}>
          <AlertsPanel />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: "350ms" }}>
          <DistrictMap />
        </div>
      </div>
    </div>
  );
}
