
"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Building2, 
  Eye, 
  MoreVertical, 
  Plus, 
  Mail, 
  Phone 
} from "lucide-react";
import Link from "next/link";

const tenants = [
  { 
    id: 'T-001', 
    name: 'iFix Solutions', 
    plan: 'Enterprise', 
    status: 'Active', 
    expiry: '2025-12-31', 
    email: 'contact@ifix.com', 
    phone: '+1 555-0001' 
  },
  { 
    id: 'T-002', 
    name: 'Mobile World', 
    plan: 'Starter', 
    status: 'Trialing', 
    expiry: '2024-04-15', 
    email: 'hello@mobileworld.io', 
    phone: '+1 555-0002' 
  },
  { 
    id: 'T-003', 
    name: 'Tech Repairs Co', 
    plan: 'Professional', 
    status: 'Active', 
    expiry: '2024-11-30', 
    email: 'info@techrepairs.co', 
    phone: '+1 555-0003' 
  },
  { 
    id: 'T-004', 
    name: 'QuickFix Hub', 
    plan: 'Enterprise', 
    status: 'Active', 
    expiry: '2025-06-20', 
    email: 'support@quickfix.com', 
    phone: '+1 555-0004' 
  },
  { 
    id: 'T-005', 
    name: 'Gadget Guard', 
    plan: 'Professional', 
    status: 'Suspended', 
    expiry: '2024-01-10', 
    email: 'admin@gadgetguard.net', 
    phone: '+1 555-0005' 
  },
];

export default function TenantsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline">Tenants</h1>
            <p className="text-muted-foreground">Manage platform subscriptions and shop profiles.</p>
          </div>
          <Button className="bg-primary text-white hover:bg-primary/90 flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Tenant
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 bg-card/30 p-4 rounded-lg border border-border/50">
          <div className="relative w-full sm:w-96">
            <Input placeholder="Search by shop name, email or ID..." className="pl-10" />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        <div className="rounded-lg border border-border/50 overflow-hidden bg-card/30 backdrop-blur">
          <Table>
            <TableHeader className="bg-secondary/50">
              <TableRow>
                <TableHead>Shop Details</TableHead>
                <TableHead>Subscription</TableHead>
                <TableHead>Contact Info</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tenants.map((tenant) => (
                <TableRow key={tenant.id} className="hover:bg-secondary/30 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center font-bold text-primary">
                        {tenant.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-bold">{tenant.name}</div>
                        <div className="text-[10px] text-muted-foreground font-mono">{tenant.id}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5 uppercase tracking-wider text-[10px]">
                      {tenant.plan}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5"><Mail className="w-3 h-3" /> {tenant.email}</div>
                      <div className="flex items-center gap-1.5"><Phone className="w-3 h-3" /> {tenant.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={tenant.status === 'Suspended' ? 'destructive' : tenant.status === 'Trialing' ? 'secondary' : 'default'} className="text-[10px] h-5">
                      {tenant.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm font-medium">
                    {tenant.expiry}
                  </TableCell>
                  <TableCell className="text-right">
                    <Link href={`/tenants/${tenant.id}`}>
                      <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardLayout>
  );
}
