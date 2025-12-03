import { useState } from "react";
import { CheckCircle, XCircle, Clock, Eye, FileText, User, Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ApprovalItem {
  id: string;
  type: "kyc" | "product" | "document";
  name: string;
  submittedAt: string;
  status: "pending" | "urgent" | "review";
  details: string;
  avatar?: string;
}

const approvalItems: ApprovalItem[] = [
  { id: "1", type: "kyc", name: "Ramesh Kumar", submittedAt: "2 hours ago", status: "urgent", details: "KYC documents pending verification" },
  { id: "2", type: "kyc", name: "Lakshmi Devi", submittedAt: "4 hours ago", status: "pending", details: "Address proof needs review" },
  { id: "3", type: "product", name: "Handwoven Silk Saree", submittedAt: "1 hour ago", status: "pending", details: "New listing from verified seller" },
  { id: "4", type: "product", name: "Terracotta Pot Set", submittedAt: "3 hours ago", status: "review", details: "Price verification required" },
  { id: "5", type: "document", name: "Suresh Craftworks", submittedAt: "5 hours ago", status: "pending", details: "Bank details update" },
  { id: "6", type: "kyc", name: "Priya Sharma", submittedAt: "6 hours ago", status: "pending", details: "Identity verification" },
];

const statusStyles = {
  pending: "bg-warning/10 text-warning border-warning/20",
  urgent: "bg-destructive/10 text-destructive border-destructive/20",
  review: "bg-info/10 text-info border-info/20",
};

const statusLabels = {
  pending: "Pending",
  urgent: "Urgent",
  review: "In Review",
};

export default function Approvals() {
  const [filter, setFilter] = useState<"all" | "pending" | "urgent">("all");

  const filteredItems = approvalItems.filter((item) => {
    if (filter === "all") return true;
    return item.status === filter;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "kyc": return User;
      case "product": return Package;
      default: return FileText;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">
          Approvals
        </h1>
        <p className="mt-1 text-muted-foreground">
          Review and approve artisan registrations, products, and documents.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Pending KYC", value: 12, color: "bg-primary" },
          { label: "Product Reviews", value: 8, color: "bg-accent" },
          { label: "Document Verification", value: 5, color: "bg-success" },
        ].map((stat, index) => (
          <div
            key={stat.label}
            className="rounded-xl bg-card p-4 shadow-soft animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-3">
              <div className={cn("h-3 w-3 rounded-full", stat.color)} />
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-card-foreground">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="animate-slide-up" style={{ animationDelay: "150ms" }}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <TabsList className="bg-muted">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="kyc">Artisan KYC</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>
          <div className="flex gap-2">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
            >
              All
            </Button>
            <Button
              variant={filter === "pending" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("pending")}
            >
              Pending
            </Button>
            <Button
              variant={filter === "urgent" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("urgent")}
            >
              Urgent
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="mt-6">
          <div className="space-y-3">
            {filteredItems.map((item, index) => {
              const Icon = getTypeIcon(item.type);
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-xl bg-card p-4 shadow-soft transition-all hover:shadow-medium animate-slide-up"
                  style={{ animationDelay: `${(index + 3) * 50}ms` }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-card-foreground truncate">
                        {item.name}
                      </p>
                      <Badge variant="outline" className={cn("shrink-0", statusStyles[item.status])}>
                        {statusLabels[item.status]}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {item.details}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      <Clock className="inline h-3 w-3 mr-1" />
                      {item.submittedAt}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" variant="ghost">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="default" className="bg-success hover:bg-success/90">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="destructive">
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="kyc" className="mt-6">
          <div className="space-y-3">
            {filteredItems.filter(i => i.type === "kyc").map((item, index) => {
              const Icon = getTypeIcon(item.type);
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-xl bg-card p-4 shadow-soft transition-all hover:shadow-medium"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-card-foreground truncate">{item.name}</p>
                      <Badge variant="outline" className={cn("shrink-0", statusStyles[item.status])}>
                        {statusLabels[item.status]}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{item.details}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" variant="ghost"><Eye className="h-4 w-4" /></Button>
                    <Button size="sm" variant="default" className="bg-success hover:bg-success/90"><CheckCircle className="h-4 w-4" /></Button>
                    <Button size="sm" variant="destructive"><XCircle className="h-4 w-4" /></Button>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="products" className="mt-6">
          <div className="space-y-3">
            {filteredItems.filter(i => i.type === "product").map((item) => {
              const Icon = getTypeIcon(item.type);
              return (
                <div key={item.id} className="flex items-center gap-4 rounded-xl bg-card p-4 shadow-soft transition-all hover:shadow-medium">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-card-foreground truncate">{item.name}</p>
                      <Badge variant="outline" className={cn("shrink-0", statusStyles[item.status])}>
                        {statusLabels[item.status]}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{item.details}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" variant="ghost"><Eye className="h-4 w-4" /></Button>
                    <Button size="sm" variant="default" className="bg-success hover:bg-success/90"><CheckCircle className="h-4 w-4" /></Button>
                    <Button size="sm" variant="destructive"><XCircle className="h-4 w-4" /></Button>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="documents" className="mt-6">
          <div className="space-y-3">
            {filteredItems.filter(i => i.type === "document").map((item) => {
              const Icon = getTypeIcon(item.type);
              return (
                <div key={item.id} className="flex items-center gap-4 rounded-xl bg-card p-4 shadow-soft transition-all hover:shadow-medium">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                    <Icon className="h-6 w-6 text-success" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-card-foreground truncate">{item.name}</p>
                      <Badge variant="outline" className={cn("shrink-0", statusStyles[item.status])}>
                        {statusLabels[item.status]}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{item.details}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" variant="ghost"><Eye className="h-4 w-4" /></Button>
                    <Button size="sm" variant="default" className="bg-success hover:bg-success/90"><CheckCircle className="h-4 w-4" /></Button>
                    <Button size="sm" variant="destructive"><XCircle className="h-4 w-4" /></Button>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
