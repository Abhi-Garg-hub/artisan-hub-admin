import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AdminLayout } from "@/components/layout/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Approvals from "./pages/Approvals";
import ProductsSellers from "./pages/ProductsSellers";
import ProductsCatalog from "./pages/ProductsCatalog";
import Orders from "./pages/Orders";
import Hotels from "./pages/Hotels";
import Festivals from "./pages/Festivals";
import AdminProfile from "./pages/AdminProfile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<AdminLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard/districts" element={<Dashboard />} />
            <Route path="/dashboard/insights" element={<Dashboard />} />
            <Route path="/dashboard/alerts" element={<Dashboard />} />
            <Route path="/approvals" element={<Approvals />} />
            <Route path="/approvals/kyc" element={<Approvals />} />
            <Route path="/approvals/products" element={<Approvals />} />
            <Route path="/approvals/reverification" element={<Approvals />} />
            <Route path="/products-sellers" element={<ProductsSellers />} />
            <Route path="/products-sellers/sellers" element={<ProductsSellers />} />
            <Route path="/products-sellers/catalog" element={<ProductsCatalog />} />
            <Route path="/products-sellers/communication" element={<ProductsSellers />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/orders/audit" element={<Orders />} />
            <Route path="/orders/disputes" element={<Orders />} />
            <Route path="/orders/transactions" element={<Orders />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/festivals" element={<Festivals />} />
            <Route path="/admin" element={<AdminProfile />} />
            <Route path="/admin/roles" element={<AdminProfile />} />
            <Route path="/admin/logs" element={<AdminProfile />} />
            <Route path="/admin/config" element={<AdminProfile />} />
            <Route path="/admin/support" element={<AdminProfile />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
