"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Search, UserPlus, Smartphone, FileText, CheckCircle2, Phone, Calendar, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export function AdvisorDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-primary text-primary-foreground border-none shadow-lg shadow-primary/20">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Smartphone className="h-5 w-5" /> Intake Device
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">Register a new repair request from a customer.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="secondary" className="w-full gap-2 font-bold h-11">
              <Plus className="h-4 w-4" /> New Ticket
            </Button>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-accent" /> Register Customer
            </CardTitle>
            <CardDescription>Add new customer profile to the system.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full gap-2 h-11">
              Add Customer
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <FileText className="h-5 w-5 text-indigo-500" /> Billing
            </CardTitle>
            <CardDescription>Generate invoices and collect payments.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full gap-2 h-11">
              Quick Invoice
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Intake Activity</CardTitle>
              <CardDescription>Last 5 devices processed today.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-xs text-primary gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {[
                { id: "TK-4921", device: "iPhone 13 Pro", customer: "Sarah Johnson", time: "10:45 AM", status: "Diagnosis" },
                { id: "TK-4920", device: "MacBook Air M2", customer: "Michael Chen", time: "11:20 AM", status: "Waiting Approval" },
                { id: "TK-4919", device: "Samsung S22", customer: "David Ross", time: "12:15 PM", status: "Diagnosis" },
                { id: "TK-4918", device: "Dell XPS 15", customer: "Emma White", time: "01:30 PM", status: "Received" },
                { id: "TK-4917", device: "iPad Air 4", customer: "John Doe", time: "02:45 PM", status: "Received" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 hover:bg-secondary/20 rounded-lg transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-secondary/50 rounded flex items-center justify-center">
                      <Smartphone className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{item.device}</p>
                      <p className="text-xs text-muted-foreground">{item.customer} • {item.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium">{item.time}</p>
                    <Badge variant="outline" className="text-[10px] mt-1 h-4 px-1.5">{item.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-card/50 border-emerald-500/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-emerald-500">
                <CheckCircle2 className="h-5 w-5" />
                Ready for Pickup
              </CardTitle>
              <CardDescription>Call customers for collection.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { device: "iPhone 12", customer: "Sarah Smith", phone: "555-0123", amount: "₹1,200" },
                  { device: "MacBook Pro", customer: "Kevin Hart", phone: "555-9921", amount: "₹3,800" },
                  { device: "Google Pixel 6", customer: "Ray Allen", phone: "555-8842", amount: "₹850" },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col p-3 bg-emerald-500/5 rounded-lg border border-emerald-500/10">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-bold">{item.customer}</p>
                        <p className="text-xs text-muted-foreground">{item.device}</p>
                      </div>
                      <Badge className="bg-emerald-500 text-white font-bold">{item.amount}</Badge>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline" className="flex-1 h-8 text-[11px] gap-2">
                        <Phone className="w-3 h-3" /> Call
                      </Button>
                      <Button size="sm" variant="secondary" className="flex-1 h-8 text-[11px] bg-emerald-500/20 text-emerald-500 hover:bg-emerald-500/30">
                        Deliver
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-secondary/20 border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" /> Delivery Schedule
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              <p className="text-muted-foreground">3 items scheduled for home delivery today.</p>
              <Button variant="link" className="p-0 h-auto text-primary text-[10px] font-bold">Manage Schedule</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
