import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  CheckCircle,
  Package,
  ShoppingCart,
  User,
  Hotel,
  PartyPopper,
  ChevronDown,
  ChevronRight,
  MapPin,
  TrendingUp,
  Bell,
  FileCheck,
  PackageCheck,
  RefreshCw,
  Users,
  FolderOpen,
  MessageSquare,
  ClipboardList,
  CreditCard,
  FileText,
  Shield,
  Settings,
  Logs,
  Headphones,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  subItems?: { title: string; href: string; icon: React.ElementType }[];
}

const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
    subItems: [
      { title: "District Analytics", href: "/dashboard/districts", icon: MapPin },
      { title: "Marketplace Insights", href: "/dashboard/insights", icon: TrendingUp },
      { title: "Alerts & Notifications", href: "/dashboard/alerts", icon: Bell },
    ],
  },
  {
    title: "Approvals",
    href: "/approvals",
    icon: CheckCircle,
    subItems: [
      { title: "Artisan KYC Review", href: "/approvals/kyc", icon: FileCheck },
      { title: "Product Listing Review", href: "/approvals/products", icon: PackageCheck },
      { title: "Re-verification", href: "/approvals/reverification", icon: RefreshCw },
    ],
  },
  {
    title: "Products & Sellers",
    href: "/products-sellers",
    icon: Package,
    subItems: [
      { title: "Seller Profiles", href: "/products-sellers/sellers", icon: Users },
      { title: "Product Catalog", href: "/products-sellers/catalog", icon: FolderOpen },
      { title: "Communication Center", href: "/products-sellers/communication", icon: MessageSquare },
    ],
  },
  {
    title: "Orders & Transactions",
    href: "/orders",
    icon: ShoppingCart,
    subItems: [
      { title: "Order Audit", href: "/orders/audit", icon: ClipboardList },
      { title: "Refund & Disputes", href: "/orders/disputes", icon: CreditCard },
      { title: "Transaction Log", href: "/orders/transactions", icon: FileText },
    ],
  },
  {
    title: "Hotels",
    href: "/hotels",
    icon: Hotel,
  },
  {
    title: "Festivals",
    href: "/festivals",
    icon: PartyPopper,
  },
  {
    title: "Admin Profile",
    href: "/admin",
    icon: User,
    subItems: [
      { title: "Roles & Permissions", href: "/admin/roles", icon: Shield },
      { title: "System Logs", href: "/admin/logs", icon: Logs },
      { title: "Platform Config", href: "/admin/config", icon: Settings },
      { title: "Support Tickets", href: "/admin/support", icon: Headphones },
    ],
  },
];

export function AdminSidebar() {
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>(["Dashboard"]);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleExpanded = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-sidebar">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-accent">
          <Package className="h-5 w-5 text-sidebar-primary-foreground" />
        </div>
        <div>
          <h1 className="font-display text-lg font-bold text-sidebar-foreground">
            CraftAdmin
          </h1>
          <p className="text-xs text-sidebar-foreground/60">Government Portal</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.title}>
              {item.subItems ? (
                <div>
                  <button
                    onClick={() => toggleExpanded(item.title)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive(item.href)
                        ? "bg-sidebar-accent text-sidebar-primary"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </div>
                    {expandedItems.includes(item.title) ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                  {expandedItems.includes(item.title) && (
                    <ul className="mt-1 space-y-1 pl-4">
                      {item.subItems.map((subItem) => (
                        <li key={subItem.href}>
                          <NavLink
                            to={subItem.href}
                            onClick={() => setIsMobileOpen(false)}
                            className={({ isActive }) =>
                              cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                                isActive
                                  ? "bg-sidebar-primary/10 text-sidebar-primary font-medium"
                                  : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                              )
                            }
                          >
                            <subItem.icon className="h-4 w-4" />
                            <span>{subItem.title}</span>
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <NavLink
                  to={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-primary"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                    )
                  }
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.title}</span>
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar-accent">
            <User className="h-5 w-5 text-sidebar-foreground" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-medium text-sidebar-foreground">Admin User</p>
            <p className="truncate text-xs text-sidebar-foreground/60">Super Admin</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed left-4 top-4 z-50 md:hidden"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 transform transition-transform duration-300 md:hidden",
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <SidebarContent />
      </aside>

      {/* Desktop Sidebar */}
      <aside className="hidden md:fixed md:inset-y-0 md:left-0 md:flex md:w-72">
        <SidebarContent />
      </aside>
    </>
  );
}
