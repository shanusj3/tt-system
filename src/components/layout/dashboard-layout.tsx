"use client";

import * as React from "react";
import { 
  LayoutDashboard, 
  Ticket, 
  Users, 
  Smartphone, 
  Package, 
  BarChart3, 
  Settings, 
  UserCircle,
  LogOut,
  Search,
  Bell,
  Cpu,
  ChevronDown,
  Building2,
  Sun,
  Moon
} from "lucide-react";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarHeader, 
  SidebarInset, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useRole } from "@/context/RoleContext";
import { useTheme } from "@/context/ThemeContext";
import { signOut } from "firebase/auth";
import { useAuth } from "@/firebase";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: ["SUPER_ADMIN", "SHOP_OWNER", "SERVICE_ADVISOR", "TECHNICIAN"] },
  { name: "Tenants", href: "/tenants", icon: Building2, roles: ["SUPER_ADMIN"] },
  { name: "Tickets", href: "/tickets", icon: Ticket, roles: ["SHOP_OWNER", "SERVICE_ADVISOR", "TECHNICIAN"] },
  { name: "Customers", href: "/customers", icon: Users, roles: ["SHOP_OWNER", "SERVICE_ADVISOR"] },
  { name: "Inventory", href: "/inventory", icon: Package, roles: ["SHOP_OWNER"] },
  { name: "Technicians", href: "/technicians", icon: Cpu, roles: ["SHOP_OWNER"] },
  { name: "Reports", href: "/reports", icon: BarChart3, roles: ["SHOP_OWNER"] },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { role, setRole } = useRole();
  const { theme, toggleTheme } = useTheme();
  const auth = useAuth();

  const filteredNav = navigation.filter(item => item.roles.includes(role));

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="border-r border-sidebar-border">
        <SidebarHeader className="h-16 flex items-center px-6 border-b border-sidebar-border">
          <Link href="/dashboard" className="flex items-center gap-2 font-headline font-bold text-xl text-primary">
            <Smartphone className="w-6 h-6" />
            <span className="group-data-[collapsible=icon]:hidden">FixFlow</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">Menu</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {filteredNav.map((item) => (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={pathname.startsWith(item.href)}
                      tooltip={item.name}
                    >
                      <Link href={item.href}>
                        <item.icon className="w-5 h-5" />
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="border-t border-sidebar-border p-4">
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton tooltip="Switch Role">
                    <UserCircle className="w-5 h-5" />
                    <span className="flex-1 text-left truncate">
                      {role.replace('_', ' ')}
                    </span>
                    <ChevronDown className="w-4 h-4 opacity-50" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent side="right" align="end" className="w-56">
                  <div className="px-2 py-1.5 text-xs font-bold text-primary uppercase">Switch Preview Role</div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setRole('SUPER_ADMIN')}>Super Admin</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setRole('SHOP_OWNER')}>Shop Owner</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setRole('SERVICE_ADVISOR')}>Service Advisor</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setRole('TECHNICIAN')}>Technician</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <Settings className="w-5 h-5" />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton 
                className="text-destructive hover:text-destructive" 
                tooltip="Logout"
                onClick={handleLogout}
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <div className="relative hidden md:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-72 bg-secondary/50 pl-8 focus-visible:ring-primary"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme}
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-primary" />
            </Button>
            <div className="h-8 w-px bg-border" />
            <Link href="/portal" target="_blank">
              <Button variant="outline" size="sm" className="hidden sm:flex border-primary text-primary hover:bg-primary/10">
                Customer Portal
              </Button>
            </Link>
          </div>
        </header>
        <main className="p-4 md:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}