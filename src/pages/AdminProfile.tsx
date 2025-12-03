import { useState } from "react";
import { User, Shield, Settings, FileText, Headphones, LogOut, Key, Bell, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function AdminProfile() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    alerts: true,
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">
          Admin Profile & Settings
        </h1>
        <p className="mt-1 text-muted-foreground">
          Manage your profile, permissions, and system settings.
        </p>
      </div>

      {/* Profile Card */}
      <div className="rounded-xl bg-card p-6 shadow-soft animate-slide-up">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full gradient-primary">
            <User className="h-10 w-10 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h2 className="font-display text-xl font-semibold text-card-foreground">
              Admin User
            </h2>
            <p className="text-muted-foreground">admin@craftportal.gov.in</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge className="bg-primary/10 text-primary border-primary/20">Super Admin</Badge>
              <Badge variant="outline">Department: Handicrafts</Badge>
              <Badge variant="outline" className="text-success border-success/20">Active</Badge>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            <p>Last login: Dec 3, 2024, 10:30 AM</p>
            <p>IP: 192.168.1.xxx</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="profile" className="animate-slide-up" style={{ animationDelay: "100ms" }}>
        <TabsList className="bg-muted grid w-full grid-cols-5">
          <TabsTrigger value="profile" className="gap-2">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Profile</span>
          </TabsTrigger>
          <TabsTrigger value="roles" className="gap-2">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">Roles</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Key className="h-4 w-4" />
            <span className="hidden sm:inline">Security</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Alerts</span>
          </TabsTrigger>
          <TabsTrigger value="logs" className="gap-2">
            <FileText className="h-4 w-4" />
            <span className="hidden sm:inline">Logs</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6 space-y-6">
          <div className="rounded-xl bg-card p-6 shadow-soft">
            <h3 className="font-display text-lg font-semibold text-card-foreground mb-4">
              Personal Information
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" defaultValue="Admin User" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="admin@craftportal.gov.in" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" defaultValue="+91 98765 43210" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="department">Department</Label>
                <Input id="department" defaultValue="Handicrafts & Tourism" />
              </div>
            </div>
            <Button className="mt-4">Save Changes</Button>
          </div>
        </TabsContent>

        <TabsContent value="roles" className="mt-6 space-y-6">
          <div className="rounded-xl bg-card p-6 shadow-soft">
            <h3 className="font-display text-lg font-semibold text-card-foreground mb-4">
              Role & Permissions
            </h3>
            <div className="space-y-4">
              {[
                { role: "Super Admin", description: "Full access to all features and settings", active: true },
                { role: "Verifier", description: "Can approve/reject KYC and product listings", active: false },
                { role: "Moderator", description: "Can moderate products and handle disputes", active: false },
                { role: "Finance Admin", description: "Access to transactions and payouts", active: false },
              ].map((item) => (
                <div
                  key={item.role}
                  className={cn(
                    "flex items-center justify-between rounded-lg border p-4 transition-colors",
                    item.active ? "border-primary bg-primary/5" : "border-border"
                  )}
                >
                  <div>
                    <p className="font-medium text-card-foreground">{item.role}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  {item.active && (
                    <Badge className="bg-primary text-primary-foreground">Current</Badge>
                  )}
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="security" className="mt-6 space-y-6">
          <div className="rounded-xl bg-card p-6 shadow-soft">
            <h3 className="font-display text-lg font-semibold text-card-foreground mb-4">
              Security Settings
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-card-foreground">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-card-foreground">Login Alerts</p>
                  <p className="text-sm text-muted-foreground">Get notified of new sign-ins</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="pt-4 border-t border-border">
                <h4 className="font-medium text-card-foreground mb-3">Active Sessions</h4>
                <div className="space-y-3">
                  {[
                    { device: "Chrome on Windows", location: "Mumbai, IN", current: true },
                    { device: "Safari on iPhone", location: "Delhi, IN", current: false },
                  ].map((session, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg bg-muted/30 p-3">
                      <div className="flex items-center gap-3">
                        <Monitor className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium text-card-foreground">{session.device}</p>
                          <p className="text-xs text-muted-foreground">{session.location}</p>
                        </div>
                      </div>
                      {session.current ? (
                        <Badge variant="outline" className="text-success border-success/20">Current</Badge>
                      ) : (
                        <Button variant="ghost" size="sm" className="text-destructive">
                          <LogOut className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6 space-y-6">
          <div className="rounded-xl bg-card p-6 shadow-soft">
            <h3 className="font-display text-lg font-semibold text-card-foreground mb-4">
              Notification Preferences
            </h3>
            <div className="space-y-4">
              {[
                { key: "email", label: "Email Notifications", description: "Receive updates via email" },
                { key: "push", label: "Push Notifications", description: "Browser push notifications" },
                { key: "sms", label: "SMS Alerts", description: "Critical alerts via SMS" },
                { key: "alerts", label: "System Alerts", description: "Important system notifications" },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium text-card-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <Switch
                    checked={notifications[item.key as keyof typeof notifications]}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, [item.key]: checked })
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="logs" className="mt-6 space-y-6">
          <div className="rounded-xl bg-card p-6 shadow-soft">
            <h3 className="font-display text-lg font-semibold text-card-foreground mb-4">
              System Logs
            </h3>
            <div className="space-y-2">
              {[
                { action: "Approved KYC for Ramesh Kumar", time: "10 min ago", type: "approval" },
                { action: "Rejected product listing #4582", time: "1 hour ago", type: "rejection" },
                { action: "Updated platform configuration", time: "2 hours ago", type: "config" },
                { action: "Resolved dispute #1234", time: "3 hours ago", type: "dispute" },
                { action: "Added new admin user", time: "1 day ago", type: "admin" },
              ].map((log, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg bg-muted/30 p-3"
                >
                  <p className="text-sm text-card-foreground">{log.action}</p>
                  <span className="text-xs text-muted-foreground">{log.time}</span>
                </div>
              ))}
            </div>
            <Button variant="outline" className="mt-4 w-full">View All Logs</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
