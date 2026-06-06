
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  UserPlus, 
  Search, 
  MoreVertical, 
  Phone, 
  Mail, 
  History 
} from "lucide-react";

const customers = [
  { id: 'C-1001', name: 'Sarah Johnson', phone: '+1 555-0123', email: 's.johnson@email.com', repairs: 3, lastVisit: '2024-03-24' },
  { id: 'C-1002', name: 'Michael Chen', phone: '+1 555-0124', email: 'm.chen@email.com', repairs: 1, lastVisit: '2024-03-24' },
  { id: 'C-1003', name: 'David Ross', phone: '+1 555-0125', email: 'd.ross@email.com', repairs: 5, lastVisit: '2024-03-23' },
  { id: 'C-1004', name: 'Emma White', phone: '+1 555-0126', email: 'e.white@email.com', repairs: 2, lastVisit: '2024-03-23' },
  { id: 'C-1005', name: 'James Wilson', phone: '+1 555-0127', email: 'j.wilson@email.com', repairs: 1, lastVisit: '2024-03-22' },
];

export default function CustomersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline">Customers</h1>
            <p className="text-muted-foreground">Manage your customer database and repair history.</p>
          </div>
          <Button className="bg-primary text-white hover:bg-primary/90 flex items-center gap-2">
            <UserPlus className="w-4 h-4" /> Add Customer
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 bg-card/30 p-4 rounded-lg border border-border/50">
          <div className="relative w-full sm:w-96">
            <Input placeholder="Search by name, phone or email..." className="pl-10" />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        <div className="rounded-lg border border-border/50 overflow-hidden bg-card/30 backdrop-blur">
          <Table>
            <TableHeader className="bg-secondary/50">
              <TableRow>
                <TableHead>Customer ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Total Repairs</TableHead>
                <TableHead>Last Visit</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id} className="hover:bg-secondary/30 transition-colors">
                  <TableCell className="font-medium text-primary">{customer.id}</TableCell>
                  <TableCell>
                    <div className="font-medium">{customer.name}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {customer.phone}</span>
                      <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {customer.email}</span>
                    </div>
                  </TableCell>
                  <TableCell>{customer.repairs}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{customer.lastVisit}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary" title="View History">
                      <History className="w-4 h-4" />
                    </Button>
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
