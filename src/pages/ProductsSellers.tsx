import { useState } from "react";
import { Search, Filter, MoreVertical, Eye, Edit, Ban, Mail, CheckCircle, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Seller {
  id: string;
  name: string;
  location: string;
  products: number;
  revenue: string;
  status: "verified" | "pending" | "flagged";
  lastActive: string;
}

const sellers: Seller[] = [
  { id: "1", name: "Ramesh Pottery Works", location: "District North", products: 24, revenue: "₹1.2L", status: "verified", lastActive: "2 hours ago" },
  { id: "2", name: "Lakshmi Textiles", location: "District South", products: 45, revenue: "₹2.8L", status: "verified", lastActive: "5 hours ago" },
  { id: "3", name: "Krishna Woodcraft", location: "District East", products: 18, revenue: "₹85K", status: "pending", lastActive: "1 day ago" },
  { id: "4", name: "Devi Silk House", location: "District West", products: 67, revenue: "₹4.5L", status: "verified", lastActive: "30 min ago" },
  { id: "5", name: "Ganesh Metal Arts", location: "District Central", products: 32, revenue: "₹1.8L", status: "flagged", lastActive: "3 days ago" },
  { id: "6", name: "Surya Handicrafts", location: "District North", products: 28, revenue: "₹95K", status: "verified", lastActive: "1 hour ago" },
];

const statusStyles = {
  verified: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  flagged: "bg-destructive/10 text-destructive border-destructive/20",
};

export default function ProductsSellers() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSellers = sellers.filter(
    (seller) =>
      seller.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      seller.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">
          Products & Sellers
        </h1>
        <p className="mt-1 text-muted-foreground">
          Manage artisans and their product catalogs.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Sellers", value: "1,284", icon: CheckCircle, color: "text-success" },
          { label: "Active Products", value: "8,542", icon: Eye, color: "text-primary" },
          { label: "Pending Verification", value: "45", icon: AlertTriangle, color: "text-warning" },
          { label: "Flagged Accounts", value: "12", icon: Ban, color: "text-destructive" },
        ].map((stat, index) => (
          <div
            key={stat.label}
            className="rounded-xl bg-card p-4 shadow-soft animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <stat.icon className={cn("h-5 w-5", stat.color)} />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-card-foreground">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-slide-up" style={{ animationDelay: "200ms" }}>
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search sellers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Mail className="mr-2 h-4 w-4" />
            Bulk Message
          </Button>
        </div>
      </div>

      {/* Sellers Table */}
      <div className="rounded-xl bg-card shadow-soft overflow-hidden animate-slide-up" style={{ animationDelay: "250ms" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Seller</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Location</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Products</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Revenue</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Last Active</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSellers.map((seller, index) => (
                <tr
                  key={seller.id}
                  className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                        {seller.name.charAt(0)}
                      </div>
                      <span className="font-medium text-card-foreground">{seller.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{seller.location}</td>
                  <td className="px-4 py-4 text-sm text-card-foreground">{seller.products}</td>
                  <td className="px-4 py-4 text-sm font-medium text-card-foreground">{seller.revenue}</td>
                  <td className="px-4 py-4">
                    <Badge variant="outline" className={statusStyles[seller.status]}>
                      {seller.status.charAt(0).toUpperCase() + seller.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{seller.lastActive}</td>
                  <td className="px-4 py-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Mail className="mr-2 h-4 w-4" />
                          Send Message
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Ban className="mr-2 h-4 w-4" />
                          Suspend
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
