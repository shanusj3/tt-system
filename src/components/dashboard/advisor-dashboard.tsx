
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Search, UserPlus, Smartphone, FileText, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";

export function AdvisorDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-primary text-primary-foreground border-none">
          <CardHeader>
            <CardTitle className="text-xl">Intake Device</CardTitle>
            <CardDescription className="text-primary-foreground/80">Register a new repair request.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="secondary" className="w-full gap-2 font-bold">
              <Plus className="h-4 w-4" /> New Ticket
            </Button>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle className="text-xl">Register Customer</CardTitle>
            <CardDescription>Add new customer to system.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full gap-2">
              <UserPlus className="h-4 w-4" /> Add Profile
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle className="text-xl">Billing</CardTitle>
            <CardDescription>Generate and manage invoices.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full gap-2">
              <FileText className="h-4 w-4" /> View Invoices
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle>Recent Intake History</CardTitle>
            <CardDescription>Last 5 devices received today.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { id: "TK-101", device: "iPhone 14 Pro", customer: "John Doe", status: "Diagnosis" },
                { id: "TK-102", device: "MacBook Air", customer: "Jane Smith", status: "Waiting Approval" },
                { id: "TK-103", device: "Pixel 7", customer: "Bob Ross", status: "Diagnosis" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <Smartphone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{item.device}</p>
                      <p className="text-xs text-muted-foreground">{item.customer} • {item.id}</p>
                    </div>
                  </div>
                  <div className="text-xs font-bold px-2 py-1 rounded-full bg-secondary text-foreground">
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-emerald-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              Ready for Collection
            </CardTitle>
            <CardDescription>Call customers for pickup.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { device: "iPad Pro", customer: "Alice Green", phone: "555-0192" },
                { device: "Dell XPS", customer: "Kevin Hart", phone: "555-9921" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between bg-emerald-500/5 p-3 rounded-lg border border-emerald-500/10">
                  <div>
                    <p className="text-sm font-bold">{item.customer}</p>
                    <p className="text-xs text-muted-foreground">{item.device}</p>
                  </div>
                  <Button size="sm" variant="outline" className="text-xs h-8">
                    {item.phone}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
