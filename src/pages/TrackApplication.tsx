import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import GlassCard from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Search, FileText, Clock, CheckCircle, XCircle, AlertCircle, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface Application {
  id: string;
  visa_type: string;
  destination_country: string;
  status: string;
  created_at: string;
  travel_date: string | null;
  updated_at: string;
}

const TrackApplication = () => {
  const [applicationId, setApplicationId] = useState("");
  const [application, setApplication] = useState<Application | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const trackApplication = async () => {
    if (!applicationId.trim()) {
      toast({
        title: "Error",
        description: "Please enter an application ID",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setSearched(true);

    const { data, error } = await supabase
      .from("visa_applications")
      .select("*")
      .eq("id", applicationId.trim())
      .maybeSingle();

    if (error) {
      toast({
        title: "Error",
        description: "Failed to find application",
        variant: "destructive",
      });
      setApplication(null);
    } else if (!data) {
      toast({
        title: "Not Found",
        description: "No application found with this ID",
        variant: "destructive",
      });
      setApplication(null);
    } else {
      setApplication(data);
    }

    setIsLoading(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
      case "completed":
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case "rejected":
        return <XCircle className="h-6 w-6 text-red-500" />;
      case "under_review":
      case "submitted":
        return <Clock className="h-6 w-6 text-yellow-500" />;
      case "documents_required":
        return <AlertCircle className="h-6 w-6 text-orange-500" />;
      default:
        return <FileText className="h-6 w-6 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "completed": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "rejected": return "bg-red-500/10 text-red-500 border-red-500/20";
      case "under_review": return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "documents_required": return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "submitted": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const statusSteps = [
    { key: "draft", label: "Draft" },
    { key: "submitted", label: "Submitted" },
    { key: "under_review", label: "Under Review" },
    { key: "documents_required", label: "Documents Required" },
    { key: "approved", label: "Approved" },
    { key: "completed", label: "Completed" },
  ];

  const getCurrentStep = (status: string) => {
    if (status === "rejected") return -1;
    return statusSteps.findIndex(s => s.key === status);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Track Your Application</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Enter your application ID to check the current status of your visa application
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <GlassCard className="p-8">
            <div className="space-y-4">
              <div className="text-center mb-6">
                <FileText className="h-12 w-12 text-primary mx-auto mb-4" />
                <h2 className="text-2xl font-bold">Application Tracker</h2>
                <p className="text-muted-foreground">Enter your application ID below</p>
              </div>

              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Enter Application ID (e.g., abc123-def456-...)"
                    value={applicationId}
                    onChange={(e) => setApplicationId(e.target.value)}
                    className="pl-10"
                    onKeyDown={(e) => e.key === "Enter" && trackApplication()}
                  />
                </div>
                <Button onClick={trackApplication} disabled={isLoading}>
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Track"}
                </Button>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Results Section */}
      {searched && (
        <section className="py-12 bg-secondary/30">
          <div className="container mx-auto px-4 max-w-4xl">
            {application ? (
              <div className="space-y-8">
                {/* Application Details */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {getStatusIcon(application.status)}
                        <div>
                          <CardTitle className="capitalize">
                            {application.visa_type} Visa - {application.destination_country}
                          </CardTitle>
                          <CardDescription>
                            Application ID: {application.id}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge className={getStatusColor(application.status)}>
                        {application.status.replace("_", " ")}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <div>
                        <p className="text-sm text-muted-foreground">Applied On</p>
                        <p className="font-medium">
                          {format(new Date(application.created_at), "MMM dd, yyyy")}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Last Updated</p>
                        <p className="font-medium">
                          {format(new Date(application.updated_at), "MMM dd, yyyy")}
                        </p>
                      </div>
                      {application.travel_date && (
                        <div>
                          <p className="text-sm text-muted-foreground">Travel Date</p>
                          <p className="font-medium">
                            {format(new Date(application.travel_date), "MMM dd, yyyy")}
                          </p>
                        </div>
                      )}
                      <div>
                        <p className="text-sm text-muted-foreground">Status</p>
                        <p className="font-medium capitalize">
                          {application.status.replace("_", " ")}
                        </p>
                      </div>
                    </div>

                    <Separator className="my-6" />

                    {/* Status Timeline */}
                    <div>
                      <h3 className="font-semibold mb-4">Application Progress</h3>
                      <div className="relative">
                        <div className="flex justify-between">
                          {statusSteps.map((step, index) => {
                            const currentStep = getCurrentStep(application.status);
                            const isActive = index <= currentStep;
                            const isCurrent = index === currentStep;
                            
                            return (
                              <div key={step.key} className="flex flex-col items-center flex-1">
                                <div
                                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                                    isActive
                                      ? "bg-primary text-primary-foreground"
                                      : "bg-muted text-muted-foreground"
                                  } ${isCurrent ? "ring-2 ring-primary ring-offset-2" : ""}`}
                                >
                                  {index + 1}
                                </div>
                                <p className={`text-xs mt-2 text-center ${isActive ? "text-primary font-medium" : "text-muted-foreground"}`}>
                                  {step.label}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                        {/* Progress line */}
                        <div className="absolute top-4 left-0 right-0 h-0.5 bg-muted -z-10">
                          <div
                            className="h-full bg-primary transition-all"
                            style={{
                              width: `${(getCurrentStep(application.status) / (statusSteps.length - 1)) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Help Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <GlassCard>
                    <h3 className="font-semibold mb-2">Need Help?</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      If you have questions about your application, our team is here to help.
                    </p>
                    <Button variant="outline" size="sm">Contact Support</Button>
                  </GlassCard>
                  <GlassCard>
                    <h3 className="font-semibold mb-2">Upload Documents</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Submit additional documents required for your application.
                    </p>
                    <Button variant="outline" size="sm">Upload Documents</Button>
                  </GlassCard>
                </div>
              </div>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <XCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Application Not Found</h3>
                  <p className="text-muted-foreground">
                    Please check the application ID and try again
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      )}
    </Layout>
  );
};

export default TrackApplication;
