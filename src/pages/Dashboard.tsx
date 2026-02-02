import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import GlassCard from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useNavigate } from "react-router-dom";
import { 
  User, FileText, CreditCard, Bell, Settings, LogOut,
  CheckCircle, Clock, AlertCircle, Calendar, Download,
  Eye, MessageSquare, Phone, Mail, Upload, Shield, Loader2, Users
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface VisaApplication {
  id: string;
  visa_type: string;
  destination_country: string;
  status: string;
  created_at: string;
  updated_at: string;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  is_read: boolean;
  created_at: string;
}

interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: string;
  created_at: string;
}

const Dashboard = () => {
  const { user, profile, role, isConsultant, isAdmin, signOut, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<VisaApplication[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    setIsLoading(true);
    
    // Fetch applications
    const { data: appsData } = await supabase
      .from("visa_applications")
      .select("*")
      .eq("user_id", user?.id)
      .order("created_at", { ascending: false });
    
    if (appsData) setApplications(appsData);

    // Fetch notifications
    const { data: notifData } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", user?.id)
      .order("created_at", { ascending: false })
      .limit(10);
    
    if (notifData) setNotifications(notifData);

    // Fetch payments
    const { data: paymentData } = await supabase
      .from("payments")
      .select("*")
      .eq("user_id", user?.id)
      .order("created_at", { ascending: false });
    
    if (paymentData) setPayments(paymentData);

    setIsLoading(false);
  };

  const handleSignOut = async () => {
    await signOut();
    toast({ title: "Signed out successfully" });
    navigate("/");
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { variant: string; label: string }> = {
      draft: { variant: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300", label: "Draft" },
      submitted: { variant: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300", label: "Submitted" },
      under_review: { variant: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300", label: "Under Review" },
      documents_required: { variant: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300", label: "Docs Required" },
      approved: { variant: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300", label: "Approved" },
      rejected: { variant: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300", label: "Rejected" },
      completed: { variant: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300", label: "Completed" },
      pending: { variant: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300", label: "Pending" },
    };
    
    const config = statusMap[status] || { variant: "bg-gray-100 text-gray-700", label: status };
    return <Badge className={config.variant}>{config.label}</Badge>;
  };

  const getVisaTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      study: "Study Visa",
      work: "Work Visa",
      business: "Business Visa",
      tourism: "Tourist Visa",
      immigration: "Immigration",
      extension: "Visa Extension",
      document: "Document Services",
    };
    return labels[type] || type;
  };

  if (authLoading || isLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-8 bg-secondary/30 min-h-screen">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold">
                Welcome, {profile?.full_name || user?.email?.split("@")[0]}! 👋
              </h1>
              <p className="text-muted-foreground">Manage your visa applications and documents</p>
              {role === "admin" && (
                <Badge className="mt-2 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                  <Shield className="h-3 w-3 mr-1" />
                  Admin
                </Badge>
              )}
              {role === "consultant" && (
                <Badge className="mt-2 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                  <Users className="h-3 w-3 mr-1" />
                  Consultant
                </Badge>
              )}
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              {isConsultant && (
                <Link to="/consultant">
                  <Button variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    Consultant Panel
                  </Button>
                </Link>
              )}
              {isAdmin && (
                <Link to="/admin">
                  <Button variant="outline">
                    <Shield className="h-4 w-4 mr-2" />
                    Admin Panel
                  </Button>
                </Link>
              )}
              <Link to="/apply">
                <Button className="bg-gradient-accent">
                  New Application
                </Button>
              </Link>
              <Link to="/settings">
                <Button variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              </Link>
              <Button variant="ghost" onClick={handleSignOut}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <GlassCard>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Applications</p>
                  <p className="text-3xl font-bold text-primary">{applications.length}</p>
                </div>
                <FileText className="h-10 w-10 text-primary/20" />
              </div>
            </GlassCard>
            <GlassCard>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Documents</p>
                  <p className="text-3xl font-bold text-yellow-600">
                    {applications.filter(a => a.status === "documents_required").length}
                  </p>
                </div>
                <Upload className="h-10 w-10 text-yellow-600/20" />
              </div>
            </GlassCard>
            <GlassCard>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Payments</p>
                  <p className="text-3xl font-bold text-red-600">
                    ₹{payments.filter(p => p.status === "pending").reduce((sum, p) => sum + Number(p.amount), 0).toLocaleString()}
                  </p>
                </div>
                <CreditCard className="h-10 w-10 text-red-600/20" />
              </div>
            </GlassCard>
            <GlassCard>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Notifications</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {notifications.filter(n => !n.is_read).length}
                  </p>
                </div>
                <Bell className="h-10 w-10 text-blue-600/20" />
              </div>
            </GlassCard>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="applications" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-flex">
              <TabsTrigger value="applications">Applications</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
            </TabsList>

            <TabsContent value="applications" className="space-y-4">
              {applications.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">No Applications Yet</h3>
                    <p className="text-muted-foreground mb-4">Start your visa journey by creating your first application</p>
                    <Link to="/apply">
                      <Button>Create Application</Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                applications.map((app) => (
                  <Card key={app.id}>
                    <CardContent className="pt-6">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg">
                              {getVisaTypeLabel(app.visa_type)} - {app.destination_country}
                            </h3>
                            {getStatusBadge(app.status)}
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            Application ID: {app.id.slice(0, 8).toUpperCase()} • 
                            Created: {new Date(app.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                          <Button size="sm">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Contact
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="documents" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Your Documents</CardTitle>
                  <CardDescription>Manage and upload required documents</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <Upload className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Document management coming soon</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="payments" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                  <CardDescription>View and manage your payments</CardDescription>
                </CardHeader>
                <CardContent>
                  {payments.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <CreditCard className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No payment history</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {payments.map((payment) => (
                        <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <p className="font-medium">Payment</p>
                            <p className="text-sm text-muted-foreground">
                              {payment.id.slice(0, 8).toUpperCase()} • {new Date(payment.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="font-bold text-lg">
                              {payment.currency} {Number(payment.amount).toLocaleString()}
                            </span>
                            {getStatusBadge(payment.status)}
                            {payment.status === "pending" && (
                              <Link to="/payment">
                                <Button size="sm">Pay Now</Button>
                              </Link>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Notifications</CardTitle>
                  <CardDescription>Stay updated on your applications</CardDescription>
                </CardHeader>
                <CardContent>
                  {notifications.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No notifications</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {notifications.map((notif) => (
                        <div 
                          key={notif.id} 
                          className={`flex items-start gap-3 p-4 border rounded-lg ${!notif.is_read ? 'bg-primary/5 border-primary/20' : ''}`}
                        >
                          <Bell className={`h-5 w-5 mt-0.5 ${!notif.is_read ? 'text-primary' : 'text-muted-foreground'}`} />
                          <div className="flex-1">
                            <p className={`font-medium ${!notif.is_read ? '' : 'text-muted-foreground'}`}>{notif.title}</p>
                            <p className="text-sm text-muted-foreground">{notif.message}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {new Date(notif.created_at).toLocaleString()}
                            </p>
                          </div>
                          {!notif.is_read && <div className="w-2 h-2 bg-primary rounded-full mt-2" />}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Quick Actions */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Need Help?</CardTitle>
              <CardDescription>Get in touch with our support team</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                  <Phone className="h-5 w-5" />
                  <span>Call Support</span>
                  <span className="text-xs text-muted-foreground">+91 99512 61166</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                  <Mail className="h-5 w-5" />
                  <span>Email Support</span>
                  <span className="text-xs text-muted-foreground">support@mannava.com</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                  <MessageSquare className="h-5 w-5" />
                  <span>Live Chat</span>
                  <span className="text-xs text-muted-foreground">Available 24/7</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;
