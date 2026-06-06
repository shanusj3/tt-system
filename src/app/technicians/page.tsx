
"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  UserPlus, 
  Wrench, 
  Clock, 
  CheckCircle2, 
  Star, 
  Mail, 
  Phone,
  MoreVertical
} from "lucide-react";

const staff = [
  { 
    id: 'T-101', 
    name: 'Alex Smith', 
    role: 'Lead Technician', 
    email: 'alex@fixflow.com', 
    phone: '+1 555-0901',
    completed: 42, 
    avgTime: '2.4h',
    rating: 4.8,
    status: 'Active'
  },
  { 
    id: 'T-102', 
    name: 'Sarah Connor', 
    role: 'Mobile Expert', 
    email: 'sarah@fixflow.com', 
    phone: '+1 555-0902',
    completed: 38, 
    avgTime: '1.8h',
    rating: 4.9,
    status: 'Active'
  },
  { 
    id: 'T-103', 
    name: 'Michael J.', 
    role: 'Laptop Specialist', 
    email: 'michael@fixflow.com', 
    phone: '+1 555-0903',
    completed: 35, 
    avgTime: '4.2h',
    rating: 4.7,
    status: 'On Break'
  },
  { 
    id: 'T-104', 
    name: 'Jessica L.', 
    role: 'Junior Tech', 
    email: 'jessica@fixflow.com', 
    phone: '+1 555-0904',
    completed: 29, 
    avgTime: '3.1h',
    rating: 4.6,
    status: 'Offline'
  },
];

export default function TechniciansPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline">Technicians</h1>
            <p className="text-muted-foreground">Manage your repair staff and monitor their performance.</p>
          </div>
          <Button className="bg-primary text-white hover:bg-primary/90 flex items-center gap-2">
            <UserPlus className="w-4 h-4" /> Add Staff
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {staff.map((member) => (
            <Card key={member.id} className="bg-card/30 border-border/50 overflow-hidden group">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-xl">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <Badge variant="outline" className={
                    member.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                    member.status === 'On Break' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                    'bg-slate-500/10 text-slate-500 border-slate-500/20'
                  }>
                    {member.status}
                  </Badge>
                </div>
                <div className="mt-4">
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <CardDescription>{member.role}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2"><Mail className="w-3 h-3" /> {member.email}</div>
                  <div className="flex items-center gap-2"><Phone className="w-3 h-3" /> {member.phone}</div>
                </div>
                
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/50">
                  <div className="text-center">
                    <p className="text-[10px] uppercase text-muted-foreground font-bold">Repairs</p>
                    <p className="text-sm font-bold flex items-center justify-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" /> {member.completed}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] uppercase text-muted-foreground font-bold">Avg. Time</p>
                    <p className="text-sm font-bold flex items-center justify-center gap-1">
                      <Clock className="w-3 h-3 text-primary" /> {member.avgTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                    <Star className="w-3 h-3 fill-current" /> {member.rating}
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 text-xs">Manage</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
