
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Smartphone, ChevronRight, UserCircle, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#14151F] text-foreground font-body selection:bg-primary selection:text-white">
      {/* Nav */}
      <nav className="fixed w-full z-50 h-20 border-b border-border/50 bg-[#14151F]/80 backdrop-blur-md flex items-center justify-between px-6 md:px-12">
        <Link href="/" className="flex items-center gap-2 font-headline font-bold text-2xl text-primary">
          <Smartphone className="w-8 h-8" />
          FixFlow
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
          <Link href="/portal" className="hover:text-primary transition-colors">Track Repair</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="hidden sm:flex">Login</Button>
          </Link>
          <Link href="/login">
            <Button className="bg-primary text-white hover:bg-primary/90 px-6">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
        <div className="absolute top-40 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-20 left-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full -z-10" />
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3 h-3" />
              Next-Gen Repair Management
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-headline leading-[1.1]">
              The OS for your <span className="text-primary italic">Repair Shop.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              FixFlow is the all-in-one SaaS platform to manage tickets, technicians, inventory, and billing for mobile and laptop repair businesses.
            </p>
            
            <Card className="bg-secondary/20 border-primary/20 max-w-md shadow-2xl">
              <CardContent className="p-4 space-y-3">
                <p className="text-xs font-bold uppercase text-primary flex items-center gap-2">
                  <UserCircle className="w-4 h-4" /> Try with Demo Roles
                </p>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2 bg-background/50 rounded border border-border">
                    <span className="font-bold text-white block">Super Admin</span>
                    Platform Control
                  </div>
                  <div className="p-2 bg-background/50 rounded border border-border">
                    <span className="font-bold text-white block">Shop Owner</span>
                    Full Shop Access
                  </div>
                  <div className="p-2 bg-background/50 rounded border border-border">
                    <span className="font-bold text-white block">Advisor</span>
                    Customer & Intake
                  </div>
                  <div className="p-2 bg-background/50 rounded border border-border">
                    <span className="font-bold text-white block">Technician</span>
                    Repair Queue
                  </div>
                </div>
                <p className="text-[10px] text-muted-foreground italic">Role-specific dashboards are available instantly after login.</p>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/login">
                <Button className="h-14 px-8 bg-primary text-white hover:bg-primary/90 text-lg font-bold w-full sm:w-auto gap-2 shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02] active:scale-[0.98]">
                  Launch Dashboard <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm shadow-2xl relative">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/30 blur-[40px] rounded-full animate-pulse" />
              <img 
                src="https://picsum.photos/seed/fixflow_hero/800/600" 
                alt="Dashboard Preview" 
                className="rounded-lg shadow-2xl border border-white/5"
                data-ai-hint="software dashboard"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="py-20 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
          <div className="flex items-center justify-center gap-2 font-headline font-bold text-3xl text-primary">
            <Smartphone className="w-10 h-10" />
            FixFlow
          </div>
          <p className="text-xs text-muted-foreground/50 pt-8">© 2024 FixFlow SaaS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
