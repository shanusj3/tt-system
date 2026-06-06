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
  Search, 
  Package, 
  AlertTriangle, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical
} from "lucide-react";

const inventory = [
  { id: 'SKU-001', name: 'iPhone 13 Pro OLED Display', category: 'Screens', stock: 2, price: 24900.00, status: 'Low Stock' },
  { id: 'SKU-002', name: 'MacBook Air M2 Battery', category: 'Batteries', stock: 1, price: 8900.00, status: 'Critical' },
  { id: 'SKU-003', name: 'USB-C Charging Port (Generic)', category: 'IC Components', stock: 45, price: 550.00, status: 'In Stock' },
  { id: 'SKU-004', name: 'iPhone 12 Back Glass', category: 'Housing', stock: 12, price: 3500.00, status: 'In Stock' },
  { id: 'SKU-005', name: 'Samsung S22 Ultra Digitizer', category: 'Screens', stock: 5, price: 18500.00, status: 'In Stock' },
  { id: 'SKU-006', name: 'Laptop Thermal Paste', category: 'Consumables', stock: 8, price: 1200.00, status: 'Low Stock' },
];

const statusColors: any = {
  'In Stock': 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  'Low Stock': 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  'Critical': 'bg-red-500/10 text-red-500 border-red-500/20',
};

export default function InventoryPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline">Inventory</h1>
            <p className="text-muted-foreground">Manage spare parts and stock levels.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <ArrowDownRight className="w-4 h-4" /> Stock In
            </Button>
            <Button className="bg-primary text-white hover:bg-primary/90 flex items-center gap-2">
              <Plus className="w-4 h-4" /> New Item
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-lg bg-card/30 border border-border/50 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Package className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase">Total SKUs</p>
              <p className="text-2xl font-bold">1,284</p>
            </div>
          </div>
          <div className="p-4 rounded-lg bg-card/30 border border-border/50 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-amber-500/10 flex items-center justify-center">
              <AlertTriangle className="h-6 w-6 text-amber-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase">Low Stock</p>
              <p className="text-2xl font-bold">14</p>
            </div>
          </div>
          <div className="p-4 rounded-lg bg-card/30 border border-border/50 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <ArrowUpRight className="h-6 w-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase">Inventory Value</p>
              <p className="text-2xl font-bold">₹12,45,000</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 bg-card/30 p-4 rounded-lg border border-border/50">
          <div className="relative w-full sm:w-96">
            <Input placeholder="Search inventory..." className="pl-10" />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        <div className="rounded-lg border border-border/50 overflow-hidden bg-card/30 backdrop-blur">
          <Table>
            <TableHeader className="bg-secondary/50">
              <TableRow>
                <TableHead>SKU</TableHead>
                <TableHead>Item Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Stock Level</TableHead>
                <TableHead>Unit Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventory.map((item) => (
                <TableRow key={item.id} className="hover:bg-secondary/30 transition-colors">
                  <TableCell className="font-mono text-xs">{item.id}</TableCell>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell className="text-sm">{item.category}</TableCell>
                  <TableCell className="font-bold">{item.stock}</TableCell>
                  <TableCell>₹{item.price.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusColors[item.status]}>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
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
