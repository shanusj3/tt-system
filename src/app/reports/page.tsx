"use client";

import * as React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Download, 
  Sparkles,
  DollarSign,
  Ticket,
  Clock,
  ArrowRight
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
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { analyzeBusinessPerformance } from "@/ai/flows/business-performance-report-analysis";
import { useToast } from "@/hooks/use-toast";

const revenueData = [
  { name: 'Mon', revenue: 24000 },
  { name: 'Tue', revenue: 13980 },
  { name: 'Wed', revenue: 48000 },
  { name: 'Thu', revenue: 39080 },
  { name: 'Fri', revenue: 68000 },
  { name: 'Sat', revenue: 52000 },
  { name: 'Sun', revenue: 31000 },
];

const categoryData = [
  { name: 'Screens', value: 45, color: 'hsl(var(--primary))' },
  { name: 'Batteries', value: 25, color: 'hsl(var(--accent))' },
  { name: 'Motherboards', value: 15, color: 'hsl(var(--chart-3))' },
  { name: 'Software', value: 10, color: 'hsl(var(--chart-4))' },
  { name: 'Other', value: 5, color: 'hsl(var(--chart-5))' },
];

export default function ReportsPage() {
  const { toast } = useToast();
  const [isAiLoading, setIsAiLoading] = React.useState(false);
  const [aiAnalysis, setAiAnalysis] = React.useState<string | null>(null);

  const handleAiAnalysis = async () => {
    setIsAiLoading(true);
    try {
      const result = await analyzeBusinessPerformance({
        totalTickets: 245,
        openTickets: 42,
        completedTickets: 203,
        revenue: 284500,
        pendingPayments: 34200,
        technicianPerformance: [
          { name: "Alex Smith", completedTickets: 42, averageResolutionTime: 2.4, pendingTickets: 3 },
          { name: "Sarah Connor", completedTickets: 38, averageResolutionTime: 1.8, pendingTickets: 2 }
        ]
      });
      setAiAnalysis(result.summary);
      toast({
        title: "Analysis Complete",
        description: "AI has finished analyzing your business metrics.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate AI analysis.",
        variant: "destructive",
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline">Reports & Analytics</h1>
            <p className="text-muted-foreground">Deep dive into your shop performance.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" /> Export CSV
            </Button>
            <Button 
              onClick={handleAiAnalysis} 
              disabled={isAiLoading}
              className="bg-gradient-to-r from-primary to-accent text-white gap-2"
            >
              <Sparkles className={`w-4 h-4 ${isAiLoading ? 'animate-spin' : ''}`} />
              {isAiLoading ? 'Analyzing...' : 'AI Insights'}
            </Button>
          </div>
        </div>

        {aiAnalysis && (
          <Card className="bg-primary/5 border-primary/20 animate-in fade-in slide-in-from-top-4 duration-500">
            <CardHeader>
              <CardTitle className="text-sm font-bold flex items-center gap-2 text-primary">
                <Sparkles className="h-4 w-4" /> AI BUSINESS SUMMARY
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-slate-300 italic">"{aiAnalysis}"</p>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-card/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground uppercase">Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹2,84,500</div>
              <p className="text-xs text-emerald-500 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +12.5%
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground uppercase">Avg. Ticket Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹1,400</div>
              <p className="text-xs text-muted-foreground mt-1">Based on last 30 days</p>
            </CardContent>
          </Card>
          <Card className="bg-card/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground uppercase">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">203</div>
              <p className="text-xs text-emerald-500 mt-1 flex items-center gap-1">
                83% Completion Rate
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground uppercase">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">42</div>
              <p className="text-xs text-amber-500 mt-1 flex items-center gap-1">
                Avg. Age: 2.4 Days
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-7">
          <Card className="md:col-span-4 bg-card/30">
            <CardHeader>
              <CardTitle>Revenue Trends</CardTitle>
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

          <Card className="md:col-span-3 bg-card/30">
            <CardHeader>
              <CardTitle>Repair Categories</CardTitle>
              <CardDescription>Distribution of repair types.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] flex items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="w-1/2 space-y-2">
                {categoryData.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span>{item.name}</span>
                    </div>
                    <span className="font-bold">{item.value}%</span>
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
