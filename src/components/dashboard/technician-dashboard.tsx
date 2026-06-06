
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Tool, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Smartphone, 
  Wrench, 
  Cpu, 
  MessageSquare,
  Sparkles,
  History,
  Timer
} from "lucide-react";
import Link from "next/link";

export function TechnicianDashboard() {
  const myTickets = [
    { id: "TK-4921", device: "iPhone 13 Pro", issue: "Broken Screen", priority: "High", status: "Repairing", time: "2h left" },
    { id: "TK-4920", device: "MacBook Air M2", issue: "Battery Replacement", priority: "Medium", status: "Diagnosis", time: "4h left" },
    { id: "TK-4919", device: "Samsung S22 Ultra", issue: "Water Damage", priority: "Critical", status: "Waiting Parts", time: "Delayed" },
    { id: "TK-4915", device: "Google Pixel 7", issue: "Charging Port", priority: "Low", status: "Ready", time: "Done" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Assigned to Me</CardTitle>
            <Tool className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-[10px] text-muted-foreground mt-1">Active workload</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Repairs</CardTitle>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-[10px] text-amber-500 mt-1">Waiting for diagnostics</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-[10px] text-emerald-500 mt-1">Goal: 6 repairs/day</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg. Repair Time</CardTitle>
            <Timer className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2h</div>
            <p className="text-[10px] text-muted-foreground mt-1">Efficiency rating: High</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-headline flex items-center gap-2">
              <Wrench className="h-5 w-5 text-primary" />
              Work Queue
            </h3>
            <Button variant="ghost" size="sm" className="text-xs gap-1">
              <History className="w-3 h-3" /> View History
            </Button>
          </div>
          
          <div className="space-y-3">
            {myTickets.map((ticket) => (
              <Card key={ticket.id} className="bg-card/50 hover:bg-card/80 transition-colors border-border/50 group">
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-secondary/50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <Smartphone className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold">{ticket.id}</span>
                          <Badge variant="outline" className={
                            ticket.priority === 'Critical' ? 'text-red-500 border-red-500/20 bg-red-500/5' :
                            ticket.priority === 'High' ? 'text-amber-500 border-amber-500/20 bg-amber-500/5' :
                            'text-blue-500 border-blue-500/20 bg-blue-500/5'
                          }>
                            {ticket.priority}
                          </Badge>
                        </div>
                        <p className="text-sm font-medium mt-1">{ticket.device}</p>
                        <p className="text-xs text-muted-foreground">{ticket.issue}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="hidden md:flex flex-col items-end mr-4">
                        <p className="text-[10px] uppercase font-bold text-muted-foreground">Estimate</p>
                        <p className={`text-xs font-bold ${ticket.time === 'Delayed' ? 'text-red-500' : 'text-primary'}`}>{ticket.time}</p>
                      </div>
                      <Link href={`/tickets/${ticket.id}`}>
                        <Button variant="outline" size="sm" className="gap-2 h-8 text-xs">
                          <Cpu className="h-3 w-3" /> Diagnose
                        </Button>
                      </Link>
                      <Button size="sm" className="bg-primary text-white h-8 text-xs px-4">
                        Update Status
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="bg-accent/5 border-accent/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-accent" />
                Stock Alerts
              </CardTitle>
              <CardDescription>Required parts for your tickets running low.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { part: "iPhone 13 OLED", stock: "2 left", color: "text-red-400" },
                { part: "MacBook Air Battery", stock: "1 left", color: "text-red-400" },
                { part: "Generic Type-C Port", stock: "5 left", color: "text-amber-400" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border">
                  <span className="text-xs font-medium">{item.part}</span>
                  <Badge variant="outline" className={`text-[10px] ${item.color} border-current`}>{item.stock}</Badge>
                </div>
              ))}
              <Button variant="outline" className="w-full text-xs h-8 border-dashed">
                Request Stock Restock
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" /> AI Repair Assist
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Use the "AI Smart Diagnosis" tool inside ticket details for complex logic board failures or unexpected reboot issues.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
