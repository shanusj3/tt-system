
"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Ticket, 
  CheckCircle2, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  Activity,
  User,
  Smartphone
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
  Line,
  Cell
} from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const performanceData = [
  { name: 'Mon', revenue: 4200, tickets: 12 },
  { name: 'Tue', revenue: 3800, tickets: 15 },
  { name: 'Wed', revenue: 5100, tickets: 18 },
  { name: 'Thu', revenue: 4600, tickets: 14 },
  { name: 'Fri', revenue: 6200, tickets: 22 },
  { name: 'Sat', revenue: 5800, tickets: 20 },
  { name: 'Sun', revenue: 3200, tickets: 8 },
];

const deviceStats = [
  { name: 'iPhone', value: 45, color: 'hsl(var(--chart-1))' },
  { name: 'Samsung', value: 25, color: 'hsl(var(--chart-2))' },
  { name: 'MacBook', value: 20, color: 'hsl(var(--chart-3))' },
  { name: 'Other', value: 10, color: 'hsl(var(--chart-4))' },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Welcome back, Admin</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your shop today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-card/50 backdrop-blur border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
              <Ticket className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,284</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-emerald-500 font-medium inline-flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> +12%
                </span> from last month
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-accent/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Repairs</CardTitle>
              <Clock className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">42</div>
              <p className="text-xs text-muted-foreground mt-1">
                8 waiting for parts
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-emerald-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">156</div>
              <p className="text-xs text-muted-foreground mt-1">
                This week
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur border-amber-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$12,450</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-emerald-500 font-medium inline-flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> +8%
                </span> from last week
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Bento Grid */}
        <div className="grid gap-6 md:grid-cols-7">
          <Card className="md:col-span-4 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-lg">Revenue Overview</CardTitle>
              <CardDescription>Daily revenue trends for the current week.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                  <XAxis 
                    dataKey="name" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                    itemStyle={{ color: 'hsl(var(--primary))' }}
                  />
                  <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="md:col-span-3 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-lg">Device Distribution</CardTitle>
              <CardDescription>Popular brands being repaired.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] flex flex-col justify-center">
              <div className="space-y-4">
                {deviceStats.map((item) => (
                  <div key={item.name} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                        {item.name}
                      </span>
                      <span className="font-medium">{item.value}%</span>
                    </div>
                    <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                      <div 
                        className="h-full transition-all" 
                        style={{ width: `${item.value}%`, backgroundColor: item.color }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity & Low Stock */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="bg-card/50 backdrop-blur">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Recent Tickets</CardTitle>
                <CardDescription>Latest repairs received.</CardDescription>
              </div>
              <Ticket className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { id: '#TK-4921', customer: 'Sarah Johnson', device: 'iPhone 13 Pro', status: 'In Progress', time: '10m ago' },
                  { id: '#TK-4920', customer: 'Michael Chen', device: 'MacBook Air M2', status: 'Diagnosis', time: '1h ago' },
                  { id: '#TK-4919', customer: 'David Ross', device: 'Samsung S22', status: 'Completed', time: '3h ago' },
                ].map((ticket) => (
                  <div key={ticket.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                        <Smartphone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{ticket.customer}</p>
                        <p className="text-xs text-muted-foreground">{ticket.device} • {ticket.id}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">{ticket.status}</p>
                      <p className="text-[10px] text-muted-foreground mt-1">{ticket.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Inventory Alerts</CardTitle>
                <CardDescription>Items running low on stock.</CardDescription>
              </div>
              <Package className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { name: 'iPhone 13 Screen', stock: 2, min: 5, supplier: 'MegaParts' },
                  { name: 'MacBook Battery A2389', stock: 1, min: 3, supplier: 'TechSource' },
                  { name: 'Samsung Charging Port IC', stock: 4, min: 10, supplier: 'IC Global' },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                        <Activity className="h-5 w-5 text-amber-500" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Supplier: {item.supplier}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-amber-500">{item.stock} left</p>
                      <p className="text-[10px] text-muted-foreground mt-1">Order ASAP</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
