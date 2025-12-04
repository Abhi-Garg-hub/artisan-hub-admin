// src/App.tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import { AuthProvider } from "@/contexts/AuthContext";
import RequireAuth from "@/components/RequireAuth";

import { AdminLayout } from "@/components/layout/AdminLayout";
import PageWrapper from "@/components/PageWrapper";

import Dashboard from "./pages/Dashboard";
import Approvals from "./pages/Approvals";
import ProductsSellers from "./pages/ProductsSellers";
import Orders from "./pages/Orders";
import Hotels from "./pages/Hotels";
import Festivals from "./pages/Festivals";
import AdminProfile from "./pages/AdminProfile";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";

const queryClient = new QueryClient();

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        {/* Public route: login */}
        <Route path="/login" element={<Login />} />

        {/* Protected admin area */}
        <Route
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          {/* child routes under AdminLayout (paths are relative) */}
          <Route index element={<PageWrapper><Dashboard /></PageWrapper>} />
          <Route path="dashboard/districts" element={<PageWrapper><Dashboard /></PageWrapper>} />
          <Route path="dashboard/insights" element={<PageWrapper><Dashboard /></PageWrapper>} />
          <Route path="dashboard/alerts" element={<PageWrapper><Dashboard /></PageWrapper>} />

          <Route path="approvals" element={<PageWrapper><Approvals /></PageWrapper>} />
          <Route path="approvals/kyc" element={<PageWrapper><Approvals /></PageWrapper>} />
          <Route path="approvals/products" element={<PageWrapper><Approvals /></PageWrapper>} />
          <Route path="approvals/reverification" element={<PageWrapper><Approvals /></PageWrapper>} />

          <Route path="products-sellers" element={<PageWrapper><ProductsSellers /></PageWrapper>} />
          <Route path="products-sellers/sellers" element={<PageWrapper><ProductsSellers /></PageWrapper>} />
          <Route path="products-sellers/catalog" element={<PageWrapper><ProductsSellers /></PageWrapper>} />
          <Route path="products-sellers/communication" element={<PageWrapper><ProductsSellers /></PageWrapper>} />

          <Route path="orders" element={<PageWrapper><Orders /></PageWrapper>} />
          <Route path="orders/audit" element={<PageWrapper><Orders /></PageWrapper>} />
          <Route path="orders/disputes" element={<PageWrapper><Orders /></PageWrapper>} />
          <Route path="orders/transactions" element={<PageWrapper><Orders /></PageWrapper>} />

          <Route path="hotels" element={<PageWrapper><Hotels /></PageWrapper>} />
          <Route path="festivals" element={<PageWrapper><Festivals /></PageWrapper>} />

          <Route path="admin" element={<PageWrapper><AdminProfile /></PageWrapper>} />
          <Route path="admin/roles" element={<PageWrapper><AdminProfile /></PageWrapper>} />
          <Route path="admin/logs" element={<PageWrapper><AdminProfile /></PageWrapper>} />
          <Route path="admin/config" element={<PageWrapper><AdminProfile /></PageWrapper>} />
          <Route path="admin/support" element={<PageWrapper><AdminProfile /></PageWrapper>} />
        </Route>

        {/* fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <AnimatedRoutes />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
