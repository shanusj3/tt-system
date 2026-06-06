
"use client";

import * as React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { useUser } from "@/firebase";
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
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

// Role mapping for demonstration purposes
type UserRole = 'SUPER_ADMIN' | 'SHOP_OWNER' | 'SERVICE_ADVISOR' | 'TECHNICIAN';

export default function DashboardPage() {
  const { user, loading } = useUser();
  const [activeRole, setActiveRole] = React.useState<UserRole>('SHOP_OWNER');

  if (loading) return (
    <DashboardLayout>
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground animate-pulse">Initializing ServiceHub...</p>
      </div>
    </DashboardLayout>
  );

  const renderDashboard = () => {
    switch (activeRole) {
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
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">
              {activeRole.replace('_', ' ')} Portal
            </h1>
            <p className="text-muted-foreground mt-1">
              Welcome back. Here is your overview for today.
            </p>
          </div>
          
          <Card className="w-full md:w-64 bg-primary/5 border-primary/20">
            <CardContent className="p-3">
              <p className="text-[10px] font-bold uppercase text-primary mb-2 px-1">Preview Role</p>
              <Select value={activeRole} onValueChange={(v) => setActiveRole(v as UserRole)}>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SUPER_ADMIN">Super Admin</SelectItem>
                  <SelectItem value="SHOP_OWNER">Shop Owner</SelectItem>
                  <SelectItem value="SERVICE_ADVISOR">Service Advisor</SelectItem>
                  <SelectItem value="TECHNICIAN">Technician</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </div>

        <div className="animate-in fade-in duration-500">
          {renderDashboard()}
        </div>
      </div>
    </DashboardLayout>
  );
}
