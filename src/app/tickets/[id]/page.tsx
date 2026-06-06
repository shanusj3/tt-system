"use client";

import * as React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, 
  Smartphone, 
  Clock, 
  User, 
  Wrench, 
  Cpu, 
  Sparkles, 
  CheckCircle,
  FileText,
  CreditCard,
  Printer
} from "lucide-react";
import Link from "next/link";
import { aiDiagnosisReportGeneration } from "@/ai/flows/ai-diagnosis-report-generation";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TicketDetailsPage({ params }: { params: { id: string } }) {
  const { id } = React.use(params);
  const { toast } = useToast();
  const [isAiLoading, setIsAiLoading] = React.useState(false);
  const [aiReport, setAiReport] = React.useState<any>(null);

  const handleAiDiagnosis = async () => {
    setIsAiLoading(true);
    try {
      const result = await aiDiagnosisReportGeneration({
        deviceType: "Mobile (iPhone 13 Pro)",
        deviceSymptoms: "Broken front glass, touch responding intermittently, black spot in top left corner.",
        initialObservations: "Severe impact damage. OLED panel visibly bleeding. Housing seems straight. No liquid indicators triggered."
      });
      setAiReport(result);
      toast({
        title: "AI Analysis Complete",
        description: "Professional diagnosis report generated.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate AI report.",
        variant: "destructive",
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/tickets">
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold font-headline">{id}</h1>
              <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">In Progress</Badge>
            </div>
            <p className="text-muted-foreground text-sm">Created on March 24, 2024 at 10:45 AM</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2">
              <Printer className="h-4 w-4" /> Print Label
            </Button>
            <Button className="bg-primary text-white hover:bg-primary/90">
              Update Status
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info Column */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-primary" />
                  Device Information
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-xs text-muted-foreground uppercase">Brand & Model</p>
                  <p className="font-medium">Apple iPhone 13 Pro</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase">Serial / IMEI</p>
                  <p className="font-medium">357284910283745</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase">Color</p>
                  <p className="font-medium">Sierra Blue</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase">Accessories</p>
                  <p className="font-medium">Original Case</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase">Condition</p>
                  <p className="font-medium">Dented corners, Cracked front</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase">Passcode</p>
                  <p className="font-medium">123456</p>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="diagnosis" className="w-full">
              <TabsList className="bg-secondary/50 p-1 mb-4">
                <TabsTrigger value="diagnosis">Diagnosis & Repair</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
              </TabsList>

              <TabsContent value="diagnosis" className="space-y-6 mt-0">
                <Card className="bg-card/50 border-primary/20 overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-4">
                    <Button 
                      onClick={handleAiDiagnosis} 
                      disabled={isAiLoading}
                      size="sm"
                      className="gap-2 bg-gradient-to-r from-primary to-accent text-white"
                    >
                      <Sparkles className={`h-4 w-4 ${isAiLoading ? 'animate-spin' : ''}`} />
                      {aiReport ? 'Re-run AI Diagnosis' : 'AI Smart Diagnosis'}
                    </Button>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">Symptoms & Notes</CardTitle>
                    <CardTitle className="text-sm font-normal text-muted-foreground">Reported by customer and technician.</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 rounded-lg bg-secondary/30">
                      <p className="text-sm font-medium mb-1">Customer Reported Issue:</p>
                      <p className="text-sm text-muted-foreground italic">"Dropped phone, screen is broken. Touch is not working properly in some areas."</p>
                    </div>
                    
                    {aiReport && (
                      <div className="space-y-6 pt-4 animate-in fade-in slide-in-from-top-4 duration-500">
                        <div className="p-5 rounded-xl bg-primary/5 border border-primary/20">
                          <h3 className="text-sm font-bold text-primary flex items-center gap-2 mb-3">
                            <Sparkles className="h-4 w-4" /> AI ANALYSIS REPORT
                          </h3>
                          <div className="prose prose-invert prose-sm">
                            <p className="text-slate-300 leading-relaxed">{aiReport.diagnosisReport}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <h4 className="text-xs font-bold uppercase text-muted-foreground">Probable Causes</h4>
                            <ul className="space-y-1">
                              {aiReport.probableCauses.map((cause: string, idx: number) => (
                                <li key={idx} className="text-sm flex items-start gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5" />
                                  {cause}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="space-y-2">
                            <h4 className="text-xs font-bold uppercase text-muted-foreground">Recommended Parts</h4>
                            <div className="flex flex-wrap gap-2">
                              {aiReport.recommendedParts.map((part: string, idx: number) => (
                                <Badge key={idx} variant="secondary" className="bg-secondary/50">
                                  {part}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="bg-card/50">
                  <CardHeader>
                    <CardTitle className="text-lg">Spare Parts Required</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-secondary/20">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 bg-primary/10 rounded flex items-center justify-center">
                            <Cpu className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">iPhone 13 Pro OLED Display (Original)</p>
                            <p className="text-xs text-muted-foreground">Part #DIS-IP13P-ORG</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold">₹24,900</p>
                          <p className="text-[10px] text-emerald-500">In Stock</p>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full border-dashed">
                        + Add Parts from Inventory
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="timeline">
                <Card className="bg-card/50">
                  <CardContent className="pt-6">
                    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-secondary before:to-transparent">
                      {[
                        { title: 'Status changed to In Progress', user: 'Alex Smith', time: '2 hours ago', icon: Wrench },
                        { title: 'AI Diagnosis Run', user: 'System (AI)', time: '3 hours ago', icon: Sparkles },
                        { title: 'Assigned to Technician', user: 'Admin', time: '4 hours ago', icon: User },
                        { title: 'Ticket Created', user: 'Service Advisor', time: 'Yesterday', icon: FileText },
                      ].map((event, idx) => (
                        <div key={idx} className="relative flex items-center justify-between pl-12">
                          <div className="absolute left-0 flex items-center justify-center w-10 h-10 bg-secondary rounded-full border-2 border-primary/20 z-10">
                            <event.icon className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{event.title}</p>
                            <p className="text-xs text-muted-foreground">{event.user} • {event.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="billing">
                <Card className="bg-card/50">
                  <CardHeader>
                    <CardTitle className="text-lg">Invoice Preview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Display Panel (OLED)</span>
                        <span>₹24,900</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Waterproof Seal</span>
                        <span>₹1,500</span>
                      </div>
                      <div className="flex justify-between text-sm font-medium pt-2 border-t">
                        <span>Total Parts</span>
                        <span>₹26,400</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Labor Charges</span>
                        <span>₹6,500</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">GST (18%)</span>
                        <span>₹5,922</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-primary/30">
                      <p className="text-lg font-bold">Estimated Total</p>
                      <p className="text-2xl font-bold text-primary">₹38,822</p>
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
                        <CreditCard className="h-4 w-4" /> Process Payment
                      </Button>
                      <Button variant="outline" className="flex-1 gap-2">
                        <FileText className="h-4 w-4" /> Generate Invoice
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Customer & Technician Sidebar */}
          <div className="space-y-6">
            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Customer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">SJ</div>
                  <div>
                    <p className="font-bold">Sarah Johnson</p>
                    <p className="text-xs text-muted-foreground">Customer since 2022</p>
                  </div>
                </div>
                <div className="space-y-2 pt-2 text-sm">
                  <p className="flex justify-between"><span className="text-muted-foreground">Phone:</span> +1 555-0123</p>
                  <p className="flex justify-between"><span className="text-muted-foreground">Email:</span> s.johnson@email.com</p>
                  <p className="flex justify-between"><span className="text-muted-foreground">Repairs:</span> 3 Total</p>
                </div>
                <Button variant="secondary" className="w-full text-xs" size="sm">View Full History</Button>
              </CardContent>
            </Card>

            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-primary" />
                  Assignment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase text-muted-foreground block mb-2">Technician</label>
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-secondary/30">
                    <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent">AS</div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Alex Smith</p>
                      <p className="text-[10px] text-muted-foreground">Expert Mobile Technician</p>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-muted-foreground block mb-2">Priority</label>
                  <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 w-full justify-center">MEDIUM PRIORITY</Badge>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-muted-foreground block mb-2">Estimated Pickup</label>
                  <p className="text-sm flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    March 26, 2024
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-emerald-500/5 border-emerald-500/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="font-bold text-emerald-500">Quality Checked</p>
                    <p className="text-xs text-muted-foreground">Pending final verification</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
