
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Smartphone, CheckCircle, Zap, Shield, ChevronRight } from "lucide-react";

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
          <Link href="/dashboard">
            <Button variant="ghost" className="hidden sm:flex">Login</Button>
          </Link>
          <Link href="/dashboard">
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
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/dashboard">
                <Button className="h-14 px-8 bg-primary text-white hover:bg-primary/90 text-lg font-bold w-full sm:w-auto gap-2">
                  Launch Dashboard <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/portal">
                <Button variant="outline" className="h-14 px-8 border-border hover:bg-white/5 text-lg font-bold w-full sm:w-auto">
                  Customer Portal
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm shadow-2xl">
              <img 
                src="https://picsum.photos/seed/fixflow_hero/800/600" 
                alt="Dashboard Preview" 
                className="rounded-lg shadow-2xl"
                data-ai-hint="software dashboard"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-[#1C1D29] p-6 rounded-2xl border border-white/10 shadow-xl hidden md:block">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-emerald-500/10 rounded-full">
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                  <p className="text-sm font-bold">1,284 Tickets</p>
                  <p className="text-[10px] text-muted-foreground">Processed this month</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold">99.9% Uptime</p>
                  <p className="text-[10px] text-muted-foreground">Cloud Data Isolated</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Stats */}
      <section className="py-20 border-y border-border/50 bg-white/2">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold font-headline mb-2">500+</p>
            <p className="text-muted-foreground text-sm uppercase tracking-widest">Shops onboarded</p>
          </div>
          <div>
            <p className="text-4xl font-bold font-headline mb-2">1M+</p>
            <p className="text-muted-foreground text-sm uppercase tracking-widest">Repairs tracked</p>
          </div>
          <div>
            <p className="text-4xl font-bold font-headline mb-2">4.9/5</p>
            <p className="text-muted-foreground text-sm uppercase tracking-widest">App Store rating</p>
          </div>
          <div>
            <p className="text-4xl font-bold font-headline mb-2">AI-Powered</p>
            <p className="text-muted-foreground text-sm uppercase tracking-widest">Diagnosis engine</p>
          </div>
        </div>
      </section>

      <footer className="py-20 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
          <div className="flex items-center justify-center gap-2 font-headline font-bold text-3xl text-primary">
            <Smartphone className="w-10 h-10" />
            FixFlow
          </div>
          <p className="text-muted-foreground max-w-md mx-auto">The world's most advanced management platform for electronic repair businesses.</p>
          <div className="flex justify-center gap-8 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Support</Link>
          </div>
          <p className="text-xs text-muted-foreground/50 pt-8">© 2024 FixFlow SaaS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
