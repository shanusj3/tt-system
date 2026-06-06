"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Building2, 
  Users, 
  CreditCard, 
  AlertTriangle, 
  TrendingUp, 
  Activity,
  CheckCircle2,
  XCircle,
  Clock
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { Badge } from "@/components/ui/badge";

const tenantStats = [
  { name: 'Jan', active: 45, new: 12 },
  { name: 'Feb', active: 52, new: 15 },
  { name: 'Mar', active: 68, new: 22 },
  { name: 'Apr', active: 85, new: 30 },
  { name: 'May', active: 110, new: 25 },
  { name: 'Jun', active: 142, new: 32 },
];

export function SuperAdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tenants</CardTitle>
            <Building2 className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">142</div>
            <p className="text-xs text-emerald-500 font-medium flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +18% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
            <CreditCard className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">128</div>
            <p className="text-xs text-muted-foreground">90% retention rate</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14</div>
            <p className="text-xs text-muted-foreground">Next 7 days</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Platform MRR</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹4,28,500</div>
            <p className="text-xs text-muted-foreground">Monthly Recurring Revenue</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-card/50">
          <CardHeader>
            <CardTitle>Tenant Growth & Acquisition</CardTitle>
            <CardDescription>Active vs New onboarding per month.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tenantStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                />
                <Bar dataKey="active" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Active Tenants" />
                <Bar dataKey="new" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} name="New Signups" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle>Recent Tenants</CardTitle>
            <CardDescription>Latest shop registrations.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "iFix Solutions", plan: "Enterprise", status: "Active", date: "2h ago", logo: "IF" },
                { name: "Mobile World", plan: "Starter", status: "Trialing", date: "5h ago", logo: "MW" },
                { name: "Tech Repairs Co", plan: "Professional", status: "Active", date: "1d ago", logo: "TR" },
                { name: "QuickFix Hub", plan: "Enterprise", status: "Active", date: "2d ago", logo: "QF" },
                { name: "Gadget Guard", plan: "Professional", status: "Suspended", date: "3d ago", logo: "GG" },
              ].map((t, idx) => (
                <div key={idx} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center font-bold text-primary text-xs">
                      {t.logo}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{t.name}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{t.plan}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={t.status === 'Suspended' ? 'destructive' : t.status === 'Trialing' ? 'secondary' : 'default'} className="text-[10px] h-5">
                      {t.status}
                    </Badge>
                    <p className="text-[10px] text-muted-foreground mt-1">{t.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-card/50 border-amber-500/20">
          <CardHeader>
            <CardTitle className="text-amber-500 flex items-center gap-2">
              <Clock className="w-5 h-5" /> Subscriptions Expiring (7 Days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "City Electronics", date: "Tomorrow", amount: "₹19,900" },
                { name: "Repair Ninja", date: "In 3 days", amount: "₹4,900" },
                { name: "Smart Fix", date: "In 5 days", amount: "₹9,900" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-amber-500/5 rounded-lg border border-amber-500/10">
                  <div>
                    <p className="text-sm font-bold">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Expires: {item.date}</p>
                  </div>
                  <p className="font-bold text-sm">{item.amount}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" /> System Health
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-secondary/30 rounded-lg">
                <p className="text-[10px] uppercase text-muted-foreground">API Uptime</p>
                <p className="text-lg font-bold text-emerald-500">99.98%</p>
              </div>
              <div className="p-3 bg-secondary/30 rounded-lg">
                <p className="text-[10px] uppercase text-muted-foreground">Database Latency</p>
                <p className="text-lg font-bold text-emerald-500">12ms</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs p-2 bg-emerald-500/10 text-emerald-500 rounded border border-emerald-500/20">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3" /> All services operational
              </span>
              <span className="font-bold">LIVE</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
