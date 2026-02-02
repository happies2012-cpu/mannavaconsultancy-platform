import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import GlassCard from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Users, FileText, Calendar, MessageSquare, Clock, CheckCircle, 
  AlertCircle, TrendingUp, Search, Filter, MoreVertical, Send,
  Loader2
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface Application {
  id: string;
  visa_type: string;
  destination_country: string;
  status: string;
  created_at: string;
  travel_date: string | null;
  user_id: string;
  notes: string | null;
}

const Consultant = () => {
  const { user, isConsultant, isAdmin, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [noteText, setNoteText] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
    } else if (!authLoading && !isConsultant && !isAdmin) {
      navigate("/dashboard");
    }
  }, [user, authLoading, isConsultant, isAdmin, navigate]);

  useEffect(() => {
    if (user && (isConsultant || isAdmin)) {
      fetchAssignedApplications();
    }
  }, [user, isConsultant, isAdmin]);

  const fetchAssignedApplications = async () => {
    setIsLoading(true);
    
    let query = supabase.from("visa_applications").select("*");
    
    if (isConsultant && !isAdmin) {
      query = query.eq("assigned_consultant", user?.id);
    }
    
    const { data, error } = await query.order("created_at", { ascending: false });
    
    if (error) {
      toast({
        title: "Error",
        description: "Failed to load applications",
        variant: "destructive",
      });
    } else {
      setApplications(data || []);
    }
    
    setIsLoading(false);
  };

  const updateApplicationStatus = async (applicationId: string, newStatus: "draft" | "submitted" | "under_review" | "documents_required" | "approved" | "rejected" | "completed") => {
    const { error } = await supabase
      .from("visa_applications")
      .update({ status: newStatus })
      .eq("id", applicationId);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update status",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Status Updated",
        description: `Application status changed to ${newStatus}`,
      });
      fetchAssignedApplications();
    }
  };

  const addNote = async () => {
    if (!selectedApplication || !noteText.trim()) return;

    const existingNotes = selectedApplication.notes || "";
    const newNotes = `${existingNotes}\n[${format(new Date(), "yyyy-MM-dd HH:mm")}] ${noteText}`;

    const { error } = await supabase
      .from("visa_applications")
      .update({ notes: newNotes.trim() })
      .eq("id", selectedApplication.id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to add note",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Note Added",
        description: "Your note has been saved",
      });
      setNoteText("");
      fetchAssignedApplications();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "rejected": return "bg-red-500/10 text-red-500 border-red-500/20";
      case "under_review": return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "documents_required": return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "submitted": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const filteredApplications = applications.filter(app =>
    app.destination_country.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.visa_type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === "submitted" || a.status === "under_review").length,
    approved: applications.filter(a => a.status === "approved").length,
    needsAction: applications.filter(a => a.status === "documents_required").length,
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
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Consultant Dashboard</h1>
            <p className="text-muted-foreground">Manage your assigned visa applications</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <GlassCard>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-sm text-muted-foreground">Total Cases</p>
                </div>
              </div>
            </GlassCard>
            
            <GlassCard>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-yellow-500/10">
                  <Clock className="h-6 w-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.pending}</p>
                  <p className="text-sm text-muted-foreground">Pending Review</p>
                </div>
              </div>
            </GlassCard>
            
            <GlassCard>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-green-500/10">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.approved}</p>
                  <p className="text-sm text-muted-foreground">Approved</p>
                </div>
              </div>
            </GlassCard>
            
            <GlassCard>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-orange-500/10">
                  <AlertCircle className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.needsAction}</p>
                  <p className="text-sm text-muted-foreground">Needs Action</p>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Applications List */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Assigned Applications</CardTitle>
                      <CardDescription>Review and manage client applications</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search..."
                          className="pl-9 w-48"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {filteredApplications.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">
                        No applications found
                      </p>
                    ) : (
                      filteredApplications.map((app) => (
                        <div
                          key={app.id}
                          onClick={() => setSelectedApplication(app)}
                          className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                            selectedApplication?.id === app.id ? "border-primary bg-primary/5" : ""
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex gap-4">
                              <Avatar>
                                <AvatarFallback>
                                  {app.destination_country.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium capitalize">
                                  {app.visa_type} Visa - {app.destination_country}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  Applied: {format(new Date(app.created_at), "MMM dd, yyyy")}
                                </p>
                                {app.travel_date && (
                                  <p className="text-sm text-muted-foreground">
                                    Travel: {format(new Date(app.travel_date), "MMM dd, yyyy")}
                                  </p>
                                )}
                              </div>
                            </div>
                            <Badge className={getStatusColor(app.status)}>
                              {app.status.replace("_", " ")}
                            </Badge>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Application Details */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Application Details</CardTitle>
                  <CardDescription>
                    {selectedApplication ? "View and update details" : "Select an application"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {selectedApplication ? (
                    <div className="space-y-6">
                      {/* Quick Actions */}
                      <div className="space-y-2">
                        <p className="text-sm font-medium">Update Status</p>
                        <div className="flex flex-wrap gap-2">
                          {(["under_review", "documents_required", "approved", "rejected"] as const).map((status) => (
                            <Button
                              key={status}
                              size="sm"
                              variant={selectedApplication.status === status ? "default" : "outline"}
                              onClick={() => updateApplicationStatus(selectedApplication.id, status)}
                              className="capitalize"
                            >
                              {status.replace("_", " ")}
                            </Button>
                          ))}
                        </div>
                      </div>

                      {/* Notes */}
                      <div className="space-y-2">
                        <p className="text-sm font-medium">Notes</p>
                        <div className="bg-muted/50 rounded-lg p-3 max-h-40 overflow-y-auto text-sm whitespace-pre-wrap">
                          {selectedApplication.notes || "No notes yet"}
                        </div>
                      </div>

                      {/* Add Note */}
                      <div className="space-y-2">
                        <p className="text-sm font-medium">Add Note</p>
                        <div className="flex gap-2">
                          <Textarea
                            placeholder="Add a note..."
                            value={noteText}
                            onChange={(e) => setNoteText(e.target.value)}
                            className="min-h-20"
                          />
                        </div>
                        <Button onClick={addNote} disabled={!noteText.trim()} className="w-full">
                          <Send className="h-4 w-4 mr-2" />
                          Add Note
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">
                      Select an application to view details
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Consultant;
