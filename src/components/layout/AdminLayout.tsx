import { Outlet } from "react-router-dom";
import { AdminSidebar } from "./AdminSidebar";
import ThemeToggle from "@/components/ThemeToggle";

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-background dark:bg-slate-900 dark:text-white">
      <AdminSidebar />

      <main className="md:pl-72">
        {/* Top-right theme toggle button */}
        <div className="flex justify-end px-6 py-4">
          <ThemeToggle />
        </div>

        {/* Main content area */}
        <div className="min-h-screen p-4 md:p-6 lg:p-8 relative overflow-hidden">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
