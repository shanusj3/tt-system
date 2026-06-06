"use client";

import * as React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, 
  Building2, 
  Shield, 
  Calendar, 
  Mail, 
  Phone, 
  MapPin, 
  CreditCard,
  AlertCircle,
  TrendingUp,
  Activity,
  History
} from "lucide-react";
import Link from "next/link";

export default function TenantDetailPage({ params }: { params: { id: string } }) {
  const { id } = React.use(params);

  // Mock data for detail view
  const tenant = {
    id,
    name: 'iFix Solutions',
    logo: 'IF',
    plan: 'Enterprise',
    status: 'Active',
    joined: '2023-01-15',
    expiry: '2025-12-31',
    email: 'contact@ifix.com',
    phone: '+1 555-0001',
    address: '742 Evergreen Terrace, Springfield, US',
    gst: '22AAAAA0000A1Z5',
    mrr: 19900.00,
    totalTickets: 2450,
    activeUsers: 8,
    storageUsed: '1.2 GB'
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/tenants">
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold font-headline">{tenant.name}</h1>
              <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">{tenant.status}</Badge>
            </div>
            <p className="text-muted-foreground text-sm">Tenant ID: {tenant.id} • Registered on {tenant.joined}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="text-destructive border-destructive/20 hover:bg-destructive/10">
              Suspend Tenant
            </Button>
            <Button className="bg-primary text-white hover:bg-primary/90">
              Edit Profile
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-card/30">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-medium text-muted-foreground uppercase">Revenue Contribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{tenant.mrr.toLocaleString()}/mo</div>
                  <p className="text-xs text-emerald-500 mt-1 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> Paid Annually
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card/30">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-medium text-muted-foreground uppercase">Lifetime Tickets</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{tenant.totalTickets}</div>
                  <p className="text-xs text-muted-foreground mt-1">Avg 120/month</p>
                </CardContent>
              </Card>
              <Card className="bg-card/30">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-medium text-muted-foreground uppercase">Storage Usage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{tenant.storageUsed}</div>
                  <p className="text-xs text-muted-foreground mt-1">Images & PDFs</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  Shop Information
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Official Email</p>
                    <p className="flex items-center gap-2 mt-1"><Mail className="w-4 h-4 text-primary" /> {tenant.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Phone Number</p>
                    <p className="flex items-center gap-2 mt-1"><Phone className="w-4 h-4 text-primary" /> {tenant.phone}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">GST Number</p>
                    <p className="flex items-center gap-2 mt-1 font-mono">{tenant.gst}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Address</p>
                    <p className="flex items-center gap-2 mt-1"><MapPin className="w-4 h-4 text-primary" /> {tenant.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <History className="h-5 w-5 text-primary" /> Recent Audit Logs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { action: 'Subscription Renewed', user: 'System', time: '2 days ago', detail: 'Enterprise Plan Extended' },
                    { action: 'User Added', user: 'Shop Owner', time: '5 days ago', detail: 'New Technician: Mike Ross' },
                    { action: 'Profile Updated', user: 'Shop Owner', time: '1 week ago', detail: 'Updated Contact Address' },
                  ].map((log, idx) => (
                    <div key={idx} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                      <div>
                        <p className="text-sm font-medium">{log.action}</p>
                        <p className="text-xs text-muted-foreground">{log.detail}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold">{log.user}</p>
                        <p className="text-[10px] text-muted-foreground">{log.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Subscription
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-center">
                  <p className="text-xs font-bold uppercase text-primary">Current Plan</p>
                  <p className="text-2xl font-black mt-1">{tenant.plan}</p>
                </div>
                <div className="space-y-3 pt-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Renewal Date</span>
                    <span className="font-bold flex items-center gap-1"><Calendar className="w-3 h-3" /> {tenant.expiry}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">User Limit</span>
                    <span className="font-bold">{tenant.activeUsers} / Unlimited</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Payment Method</span>
                    <span className="font-bold flex items-center gap-1"><CreditCard className="w-3 h-3" /> VISA **** 4242</span>
                  </div>
                </div>
                <Button className="w-full bg-primary text-white font-bold h-11">Manage Subscription</Button>
              </CardContent>
            </Card>

            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" /> Shop Health
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Database Usage</span>
                    <span className="font-bold">24%</span>
                  </div>
                  <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '24%' }} />
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-emerald-500/5 rounded-lg border border-emerald-500/20">
                  <div className="h-8 w-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-500">Security Audit Passed</p>
                    <p className="text-[10px] text-muted-foreground">Last verified: 3 days ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-amber-500">Subscription Notice</p>
                <p className="text-xs text-muted-foreground">Tenant will be notified of annual renewal in 15 days.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
