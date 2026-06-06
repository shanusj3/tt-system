
"use client";

import * as React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { useUser } from "@/firebase";
import { useRole } from "@/context/RoleContext";
import { 
  SuperAdminDashboard 
} from "@/components/dashboard/super-admin-dashboard";
import { 
  ShopOwnerDashboard 
} from "@/components/dashboard/shop-owner-dashboard";
import { 
  AdvisorDashboard 
} from "@/components/dashboard/advisor-dashboard";
import { 
  TechnicianDashboard 
} from "@/components/dashboard/technician-dashboard";

export default function DashboardPage() {
  const { loading: userLoading } = useUser();
  const { role } = useRole();

  if (userLoading) return (
    <DashboardLayout>
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground animate-pulse">Initializing ServiceHub...</p>
      </div>
    </DashboardLayout>
  );

  const renderDashboard = () => {
    switch (role) {
      case 'SUPER_ADMIN':
        return <SuperAdminDashboard />;
      case 'SHOP_OWNER':
        return <ShopOwnerDashboard />;
      case 'SERVICE_ADVISOR':
        return <AdvisorDashboard />;
      case 'TECHNICIAN':
        return <TechnicianDashboard />;
      default:
        return <ShopOwnerDashboard />;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            {role.replace('_', ' ')} Portal
          </h1>
          <p className="text-muted-foreground mt-1">
            {role === 'SUPER_ADMIN' 
              ? "Platform-wide health and tenant analytics." 
              : "Welcome back. Here is your overview for today."}
          </p>
        </div>

        <div className="animate-in fade-in duration-500">
          {renderDashboard()}
        </div>
      </div>
    </DashboardLayout>
  );
}
