"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Ticket, 
  Users, 
  DollarSign, 
  BarChart3, 
  Smartphone, 
  Cpu,
  Clock,
  TrendingUp,
  CreditCard,
  Briefcase
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Badge } from "@/components/ui/badge";

const revenueData = [
  { name: 'Mon', revenue: 24000 },
  { name: 'Tue', revenue: 13980 },
  { name: 'Wed', revenue: 48000 },
  { name: 'Thu', revenue: 39080 },
  { name: 'Fri', revenue: 68000 },
  { name: 'Sat', revenue: 52000 },
  { name: 'Sun', revenue: 31000 },
];

export function ShopOwnerDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹2,84,500</div>
            <p className="text-xs text-emerald-500 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12.5% vs last month
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Staff</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground mt-1">8 Technicians, 4 Advisors</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
            <Ticket className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">245</div>
            <p className="text-xs text-muted-foreground mt-1">42 open, 203 completed</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹34,200</div>
            <p className="text-xs text-muted-foreground mt-1">12 tickets waiting collection</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        <Card className="md:col-span-4 bg-card/50">
          <CardHeader>
            <CardTitle>Revenue Analytics</CardTitle>
            <CardDescription>Daily gross revenue for the current week.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip 
                   contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="md:col-span-3 bg-card/50">
          <CardHeader>
            <CardTitle>Technician Efficiency</CardTitle>
            <CardDescription>Tickets completed vs quality rating.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { name: "Alex Smith", completed: 42, rating: 4.8, status: 'Online' },
                { name: "Sarah Connor", completed: 38, rating: 4.9, status: 'Online' },
                { name: "Michael J.", completed: 35, rating: 4.7, status: 'Offline' },
                { name: "Jessica L.", completed: 29, rating: 4.6, status: 'Online' },
              ].map((tech, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent">
                        {tech.name.split(' ')[0][0]}
                      </div>
                      <span className={`absolute bottom-0 right-0 w-3 h-3 border-2 border-card rounded-full ${tech.status === 'Online' ? 'bg-emerald-500' : 'bg-slate-500'}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{tech.name}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{tech.completed} Done this month</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-bold text-amber-500">
                    ★ {tech.rating}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-primary" /> Popular Brands
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { brand: "Apple", count: 124, color: "bg-primary" },
              { brand: "Samsung", count: 82, color: "bg-accent" },
              { brand: "Dell", count: 45, color: "bg-indigo-500" },
              { brand: "HP", count: 31, color: "bg-slate-500" },
            ].map((item, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span>{item.brand}</span>
                  <span>{item.count} repairs</span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${item.color}`} 
                    style={{ width: `${(item.count / 150) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-accent" /> Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center gap-2 p-4 rounded-xl bg-secondary/30 hover:bg-primary/10 transition-colors border border-border group">
              <Users className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold">Manage Staff</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 rounded-xl bg-secondary/30 hover:bg-primary/10 transition-colors border border-border group">
              <CreditCard className="w-6 h-6 text-emerald-500 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold">Billing Reports</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 rounded-xl bg-secondary/30 hover:bg-primary/10 transition-colors border border-border group">
              <BarChart3 className="w-6 h-6 text-accent group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold">Performance</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 rounded-xl bg-secondary/30 hover:bg-primary/10 transition-colors border border-border group">
              <Cpu className="w-6 h-6 text-indigo-500 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold">Inventory</span>
            </button>
          </CardContent>
        </Card>

        <Card className="bg-emerald-500/5 border-emerald-500/20">
          <CardHeader>
            <CardTitle className="text-lg">Business Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Customer Retention</span>
              <span className="font-bold text-emerald-500">72%</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Avg. Repair Time</span>
              <span className="font-bold text-primary">2.4 Days</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Parts Profit Margin</span>
              <span className="font-bold text-accent">34%</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
