"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Smartphone, Search, CheckCircle2, Clock, Truck, ShieldCheck, Download, CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function CustomerPortal() {
  const [ticketId, setTicketId] = React.useState("");
  const [showStatus, setShowStatus] = React.useState(false);

  const steps = [
    { label: "Received", status: "completed", date: "Mar 24, 09:00 AM" },
    { label: "Diagnosis", status: "completed", date: "Mar 24, 11:30 AM" },
    { label: "Repairing", status: "current", date: "In Progress" },
    { label: "Quality Check", status: "pending", date: "Pending" },
    { label: "Ready", status: "pending", date: "Pending" },
  ];

  return (
    <div className="min-h-screen bg-[#14151F] text-foreground font-body">
      <header className="h-20 border-b border-border/50 flex items-center px-6 bg-[#0D0E14]">
        <Link href="/" className="flex items-center gap-2 font-headline font-bold text-2xl text-primary">
          <Smartphone className="w-8 h-8" />
          FixFlow Portal
        </Link>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Track Your Repair</h1>
          <p className="text-muted-foreground text-lg">Enter your Ticket ID or Phone Number to get real-time status updates.</p>
        </div>

        <Card className="bg-[#1C1D29] border-primary/20 shadow-2xl shadow-primary/5">
          <CardContent className="pt-8 pb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                <Input 
                  placeholder="e.g. TK-4921 or 555-0123" 
                  className="h-12 pl-12 bg-secondary/50 text-lg focus-visible:ring-primary"
                  value={ticketId}
                  onChange={(e) => setTicketId(e.target.value)}
                />
              </div>
              <Button 
                className="h-12 px-8 text-lg font-bold bg-primary text-white hover:bg-primary/90"
                onClick={() => setShowStatus(true)}
              >
                Find Ticket
              </Button>
            </div>
          </CardContent>
        </Card>

        {showStatus && (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-[#1C1D29] border-border/50 md:col-span-2">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-headline">iPhone 13 Pro</CardTitle>
                      <CardDescription>Ticket ID: TK-4921 • Serial: ...283745</CardDescription>
                    </div>
                    <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-1">In Repair</Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="relative mt-8 mb-12">
                    {/* Progress Bar */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-secondary -translate-y-1/2" />
                    <div className="absolute top-1/2 left-0 w-1/2 h-1 bg-primary -translate-y-1/2 transition-all duration-1000" />
                    
                    {/* Steps */}
                    <div className="relative flex justify-between">
                      {steps.map((step, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 border-4 border-[#1C1D29] ${
                            step.status === 'completed' ? 'bg-primary text-white' : 
                            step.status === 'current' ? 'bg-[#1C1D29] border-primary text-primary' : 
                            'bg-secondary text-muted-foreground'
                          }`}>
                            {step.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                          </div>
                          <div className="text-center">
                            <p className={`text-xs font-bold uppercase ${step.status === 'pending' ? 'text-muted-foreground' : 'text-foreground'}`}>{step.label}</p>
                            <p className="text-[10px] text-muted-foreground">{step.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-secondary/20 border border-border/50 flex items-start gap-4">
                    <Clock className="w-6 h-6 text-primary shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold">Estimated Completion</h4>
                      <p className="text-sm text-muted-foreground">Your device is currently undergoing OLED screen replacement. Estimated ready for pickup by tomorrow afternoon (Mar 26).</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card className="bg-[#1C1D29] border-border/50">
                  <CardHeader>
                    <CardTitle className="text-lg">Billing Info</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Estimated Cost</span>
                        <span className="font-bold text-xl">₹3,882</span>
                      </div>
                    </div>
                    <Button className="w-full bg-primary text-white font-bold" disabled>
                      Pay Online (Soon)
                    </Button>
                    <p className="text-[10px] text-center text-muted-foreground">Payment is collected upon pickup.</p>
                  </CardContent>
                </Card>

                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <ShieldCheck className="w-8 h-8 text-primary" />
                      <div>
                        <p className="text-sm font-bold">FixFlow Warranty</p>
                        <p className="text-[10px] text-muted-foreground">This repair includes a 90-day hardware warranty.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="flex items-center justify-center gap-6">
              <Button variant="ghost" className="text-muted-foreground hover:text-primary gap-2">
                <Download className="w-4 h-4" /> Save Receipt
              </Button>
              <Button variant="ghost" className="text-muted-foreground hover:text-primary gap-2">
                <Truck className="w-4 h-4" /> Request Delivery
              </Button>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-20 py-12 border-t border-border/50 bg-[#0D0E14] text-center">
        <p className="text-muted-foreground text-sm">© 2024 FixFlow SaaS. Powering modern repair shops worldwide.</p>
      </footer>
    </div>
  );
}
