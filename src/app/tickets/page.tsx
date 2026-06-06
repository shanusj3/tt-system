
"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Plus, 
  Filter, 
  MoreVertical, 
  Smartphone, 
  Laptop, 
  Clock,
  Eye
} from "lucide-react";
import Link from "next/link";

const tickets = [
  { 
    id: 'TK-4921', 
    customer: 'Sarah Johnson', 
    device: 'iPhone 13 Pro', 
    type: 'Mobile',
    issue: 'Broken Screen', 
    priority: 'High',
    status: 'In Progress', 
    technician: 'Alex Smith',
    date: '2024-03-24'
  },
  { 
    id: 'TK-4920', 
    customer: 'Michael Chen', 
    device: 'MacBook Air M2', 
    type: 'Laptop',
    issue: 'Not Charging', 
    priority: 'Medium',
    status: 'Diagnosis', 
    technician: 'John Doe',
    date: '2024-03-24'
  },
  { 
    id: 'TK-4919', 
    customer: 'David Ross', 
    device: 'Samsung S22', 
    type: 'Mobile',
    issue: 'Water Damage', 
    priority: 'Critical',
    status: 'Ready For Pickup', 
    technician: 'Sam Wilson',
    date: '2024-03-23'
  },
  { 
    id: 'TK-4918', 
    customer: 'Emma White', 
    device: 'Dell XPS 15', 
    type: 'Laptop',
    issue: 'Keyboard Issue', 
    priority: 'Low',
    status: 'Received', 
    technician: 'Alex Smith',
    date: '2024-03-23'
  },
];

const statusColors: any = {
  'In Progress': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  'Diagnosis': 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  'Ready For Pickup': 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  'Received': 'bg-slate-500/10 text-slate-500 border-slate-500/20',
  'Critical': 'bg-red-500/10 text-red-500 border-red-500/20',
};

export default function TicketsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline">Tickets</h1>
            <p className="text-muted-foreground">Manage all repair service requests.</p>
          </div>
          <Button className="bg-primary text-white hover:bg-primary/90 flex items-center gap-2">
            <Plus className="w-4 h-4" /> New Ticket
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 bg-card/30 p-4 rounded-lg border border-border/50">
          <div className="relative w-full sm:w-96">
            <Input placeholder="Search by customer, IMEI or ID..." className="pl-10" />
            <Filter className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button variant="outline" size="sm" className="h-10 flex-1 sm:flex-none">All Statuses</Button>
            <Button variant="outline" size="sm" className="h-10 flex-1 sm:flex-none">All Technicians</Button>
          </div>
        </div>

        <div className="rounded-lg border border-border/50 overflow-hidden bg-card/30 backdrop-blur">
          <Table>
            <TableHeader className="bg-secondary/50">
              <TableRow>
                <TableHead>Ticket ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Device</TableHead>
                <TableHead>Issue</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Technician</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.map((ticket) => (
                <TableRow key={ticket.id} className="hover:bg-secondary/30 transition-colors">
                  <TableCell className="font-medium text-primary">{ticket.id}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{ticket.customer}</span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{ticket.priority} PRIORITY</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {ticket.type === 'Mobile' ? <Smartphone className="w-4 h-4 text-muted-foreground" /> : <Laptop className="w-4 h-4 text-muted-foreground" />}
                      <span className="text-sm">{ticket.device}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm max-w-[150px] truncate">{ticket.issue}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusColors[ticket.status]}>
                      {ticket.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                        {ticket.technician.charAt(0)}
                      </div>
                      <span className="text-sm">{ticket.technician}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {ticket.date}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Link href={`/tickets/${ticket.id}`}>
                      <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardLayout>
  );
}
