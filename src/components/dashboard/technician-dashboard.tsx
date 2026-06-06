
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
  MessageSquare 
} from "lucide-react";
import Link from "next/link";

export function TechnicianDashboard() {
  const myTickets = [
    { id: "TK-4921", device: "iPhone 13 Pro", issue: "Broken Screen", priority: "High", status: "Repairing" },
    { id: "TK-4920", device: "MacBook Air", issue: "Battery Replacement", priority: "Medium", status: "Diagnosis" },
    { id: "TK-4919", device: "Samsung S22", issue: "Water Damage", priority: "Critical", status: "Waiting Parts" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Assigned to Me</CardTitle>
            <Tool className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
          </CardContent>
        </Card>
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Repairs</CardTitle>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
          </CardContent>
        </Card>
        <Card className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold font-headline flex items-center gap-2">
          <Wrench className="h-5 w-5 text-primary" />
          My Work Queue
        </h3>
        <div className="grid gap-4">
          {myTickets.map((ticket) => (
            <Card key={ticket.id} className="bg-card/50 hover:bg-card/80 transition-colors border-border/50">
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-secondary flex items-center justify-center">
                      <Smartphone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{ticket.id}</span>
                        <Badge variant="outline" className={
                          ticket.priority === 'Critical' ? 'text-red-500 border-red-500/20' :
                          ticket.priority === 'High' ? 'text-amber-500 border-amber-500/20' :
                          'text-blue-500 border-blue-500/20'
                        }>
                          {ticket.priority}
                        </Badge>
                      </div>
                      <p className="text-sm font-medium mt-1">{ticket.device}</p>
                      <p className="text-xs text-muted-foreground">{ticket.issue}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link href={`/tickets/${ticket.id}`} className="flex-1 md:flex-none">
                      <Button variant="outline" size="sm" className="w-full md:w-auto gap-2">
                        <Cpu className="h-4 w-4" /> Start Diagnosis
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm" className="gap-2">
                      <MessageSquare className="h-4 w-4" /> Notes
                    </Button>
                    <Button size="sm" className="bg-primary text-white">
                      Complete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card className="bg-accent/5 border-accent/20">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-accent" />
            Stock Alerts
          </CardTitle>
          <CardDescription>Parts assigned to your tickets that are low on stock.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {["iPhone 13 Screen", "MacBook Battery", "Type-C Port"].map((part, i) => (
              <div key={i} className="flex-none w-48 p-3 rounded-lg bg-secondary/30 border border-border">
                <p className="text-sm font-medium">{part}</p>
                <p className="text-xs text-red-400 mt-1">Low Stock: 2 units</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
