import { useState } from "react";
import { Search, Filter, Eye, RotateCcw, AlertCircle, CheckCircle2, Clock, Truck, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface Order {
  id: string;
  orderId: string;
  buyer: string;
  seller: string;
  amount: string;
  status: "processing" | "shipped" | "delivered" | "refund" | "dispute";
  date: string;
  items: number;
}

const orders: Order[] = [
  { id: "1", orderId: "ORD-2024-001", buyer: "Arun Kumar", seller: "Lakshmi Textiles", amount: "₹4,500", status: "processing", date: "Dec 3, 2024", items: 2 },
  { id: "2", orderId: "ORD-2024-002", buyer: "Priya Singh", seller: "Ramesh Pottery", amount: "₹1,200", status: "shipped", date: "Dec 2, 2024", items: 3 },
  { id: "3", orderId: "ORD-2024-003", buyer: "Vijay Sharma", seller: "Krishna Woodcraft", amount: "₹8,900", status: "delivered", date: "Dec 1, 2024", items: 1 },
  { id: "4", orderId: "ORD-2024-004", buyer: "Meera Patel", seller: "Devi Silk House", amount: "₹15,000", status: "refund", date: "Nov 30, 2024", items: 4 },
  { id: "5", orderId: "ORD-2024-005", buyer: "Rahul Verma", seller: "Ganesh Metal Arts", amount: "₹3,200", status: "dispute", date: "Nov 29, 2024", items: 2 },
  { id: "6", orderId: "ORD-2024-006", buyer: "Anita Das", seller: "Surya Handicrafts", amount: "₹2,800", status: "delivered", date: "Nov 28, 2024", items: 5 },
];

const statusConfig = {
  processing: { label: "Processing", icon: Clock, className: "bg-warning/10 text-warning border-warning/20" },
  shipped: { label: "Shipped", icon: Truck, className: "bg-info/10 text-info border-info/20" },
  delivered: { label: "Delivered", icon: CheckCircle2, className: "bg-success/10 text-success border-success/20" },
  refund: { label: "Refund", icon: RotateCcw, className: "bg-destructive/10 text-destructive border-destructive/20" },
  dispute: { label: "Dispute", icon: AlertCircle, className: "bg-destructive/10 text-destructive border-destructive/20" },
};

export default function Orders() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOrders = orders.filter(
    (order) =>
      order.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.buyer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.seller.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">
          Orders & Transactions
        </h1>
        <p className="mt-1 text-muted-foreground">
          Monitor and manage all marketplace orders.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-5">
        {[
          { label: "Active Orders", value: "342", color: "bg-primary" },
          { label: "Processing", value: "89", color: "bg-warning" },
          { label: "Shipped", value: "156", color: "bg-info" },
          { label: "Completed", value: "2,847", color: "bg-success" },
          { label: "Disputes", value: "12", color: "bg-destructive" },
        ].map((stat, index) => (
          <div
            key={stat.label}
            className="rounded-xl bg-card p-4 shadow-soft animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-2">
              <div className={cn("h-2 w-2 rounded-full", stat.color)} />
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-card-foreground">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="animate-slide-up" style={{ animationDelay: "250ms" }}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <TabsList className="bg-muted">
            <TabsTrigger value="all">All Orders</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="refunds">Refunds</TabsTrigger>
            <TabsTrigger value="disputes">Disputes</TabsTrigger>
          </TabsList>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="mt-6">
          <div className="rounded-xl bg-card shadow-soft overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Order ID</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Buyer</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Seller</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Items</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Amount</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Date</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => {
                    const status = statusConfig[order.status];
                    return (
                      <tr
                        key={order.id}
                        className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                      >
                        <td className="px-4 py-4">
                          <span className="font-mono text-sm font-medium text-primary">
                            {order.orderId}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm text-card-foreground">{order.buyer}</td>
                        <td className="px-4 py-4 text-sm text-muted-foreground">{order.seller}</td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Package className="h-4 w-4" />
                            {order.items}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm font-medium text-card-foreground">{order.amount}</td>
                        <td className="px-4 py-4">
                          <Badge variant="outline" className={status.className}>
                            <status.icon className="mr-1 h-3 w-3" />
                            {status.label}
                          </Badge>
                        </td>
                        <td className="px-4 py-4 text-sm text-muted-foreground">{order.date}</td>
                        <td className="px-4 py-4 text-right">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="active" className="mt-6">
          <div className="rounded-xl bg-card p-8 text-center shadow-soft">
            <p className="text-muted-foreground">Showing active orders...</p>
          </div>
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          <div className="rounded-xl bg-card p-8 text-center shadow-soft">
            <p className="text-muted-foreground">Showing completed orders...</p>
          </div>
        </TabsContent>

        <TabsContent value="refunds" className="mt-6">
          <div className="rounded-xl bg-card p-8 text-center shadow-soft">
            <p className="text-muted-foreground">Showing refund requests...</p>
          </div>
        </TabsContent>

        <TabsContent value="disputes" className="mt-6">
          <div className="rounded-xl bg-card p-8 text-center shadow-soft">
            <p className="text-muted-foreground">Showing dispute cases...</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
