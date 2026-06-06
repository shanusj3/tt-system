
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Smartphone, Shield, Building2, UserCircle, Wrench, Key } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  const demoUsers = [
    { role: "Super Admin", email: "admin@fixflow.com", icon: Shield, color: "text-primary" },
    { role: "Shop Owner", email: "owner@fixflow.com", icon: Building2, color: "text-emerald-500" },
    { role: "Advisor", email: "advisor@fixflow.com", icon: UserCircle, color: "text-accent" },
    { role: "Technician", email: "tech@fixflow.com", icon: Wrench, color: "text-amber-500" },
  ];

  const quickLogin = (email: string) => {
    setEmail(email);
    setPassword("password123");
    setTimeout(() => router.push("/dashboard"), 500);
  };

  return (
    <div className="min-h-screen bg-[#14151F] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full" />
      </div>

      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-8">
          <Link href="/" className="flex items-center gap-2 font-headline font-bold text-3xl text-primary">
            <Smartphone className="w-10 h-10" />
            FixFlow
          </Link>
          <div className="space-y-4">
            <h1 className="text-4xl font-bold font-headline leading-tight">
              Manage your repair shop with <span className="text-primary italic">precision.</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              The multi-tenant platform built for modern repair businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {demoUsers.map((user) => (
              <button
                key={user.role}
                onClick={() => quickLogin(user.email)}
                className="p-4 rounded-xl bg-card/50 border border-border hover:border-primary/50 hover:bg-primary/5 transition-all text-left group"
              >
                <user.icon className={`w-5 h-5 mb-2 ${user.color}`} />
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground group-hover:text-primary transition-colors">
                  {user.role}
                </p>
                <p className="text-[10px] text-muted-foreground truncate">{user.email}</p>
              </button>
            ))}
          </div>
          <p className="text-[11px] text-muted-foreground italic flex items-center gap-2">
            <Key className="w-3 h-3" /> All demo accounts use password: <span className="font-bold text-foreground">password123</span>
          </p>
        </div>

        <Card className="bg-card/50 backdrop-blur-xl border-border/50 shadow-2xl">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold font-headline">Login</CardTitle>
            <CardDescription>Enter your credentials to access your dashboard</CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="name@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-secondary/30"
                  required 
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Button variant="link" className="px-0 font-normal text-xs text-primary">
                    Forgot password?
                  </Button>
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-secondary/30"
                  required 
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full bg-primary text-white font-bold h-11 hover:bg-primary/90">
                Sign In
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Don't have an account?{" "}
                <Link href="#" className="text-primary hover:underline">
                  Contact Support
                </Link>
              </p>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
