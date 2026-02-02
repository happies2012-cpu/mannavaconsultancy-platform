import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, RefreshCw, FileText, Clock, AlertTriangle, CheckSquare } from "lucide-react";
const heroImage = "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074&auto=format&fit=crop";

const VisaExtension = () => {
  const extensionTypes = [
    {
      type: "Student Visa Extension",
      icon: "🎓",
      duration: "Up to program completion",
      processing: "4-8 weeks",
      eligibility: ["Enrolled in recognized institution", "Good academic standing", "Sufficient funds"],
      documents: ["Current visa", "Enrollment letter", "Transcripts", "Financial proof"]
    },
    {
      type: "Work Visa Extension",
      icon: "💼",
      duration: "Per employment contract",
      processing: "6-12 weeks",
      eligibility: ["Valid employment", "Employer sponsorship", "Tax compliance"],
      documents: ["Employment letter", "Contract extension", "Tax returns", "Salary proof"]
    },
    {
      type: "Tourist Visa Extension",
      icon: "✈️",
      duration: "Up to 6 months",
      processing: "2-4 weeks",
      eligibility: ["Valid tourist visa", "No criminal record", "Sufficient funds"],
      documents: ["Current visa", "Travel itinerary", "Hotel bookings", "Bank statements"]
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Current Visa Check",
      description: "Review your current visa status and extension eligibility",
      icon: FileText
    },
    {
      step: "02",
      title: "Document Preparation",
      description: "Gather and prepare all required documents for extension",
      icon: CheckSquare
    },
    {
      step: "03",
      title: "Application Submission",
      description: "Submit your extension application before visa expiry",
      icon: RefreshCw
    },
    {
      step: "04",
      title: "Approval & Status Update",
      description: "Receive approval and updated visa status",
      icon: CheckCircle
    }
  ];

  const commonDocuments = [
    "Current/Expiring Visa Copy",
    "Valid Passport (6+ months)",
    "Completed Extension Application Form",
    "Recent Passport Photographs",
    "Proof of Financial Support",
    "Medical Insurance (if required)",
    "No Criminal Record Certificate",
    "Biometric Data (if requested)",
    "Application Fee Payment Receipt",
    "Supporting Letter/Explanation"
  ];

  const tips = [
    {
      icon: Clock,
      title: "Apply Early",
      description: "Submit your extension application at least 45-60 days before your current visa expires to avoid any gaps in legal status."
    },
    {
      icon: AlertTriangle,
      title: "Don't Overstay",
      description: "Never let your visa expire before receiving extension approval. Overstaying can result in penalties and future visa restrictions."
    },
    {
      icon: CheckCircle,
      title: "Maintain Legal Status",
      description: "Continue following all visa conditions while your extension application is being processed."
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <HeroSection
        title="Visa Extension & Renewal"
        subtitle="Extend Your Stay Without Stress"
        description="Don't let visa expiry interrupt your plans. Our expert team helps you extend your student, work, or tourist visa with confidence and peace of mind."
        backgroundImage={heroImage}
        ctaText="Request Extension/Renewal"
      />

      {/* Extension Options */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Extension & Renewal Options</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Whatever type of visa you hold, we can help you extend your stay legally and efficiently
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {extensionTypes.map((extension, index) => (
              <Card key={index} className="hover:shadow-card transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-4">{extension.icon}</div>
                  <CardTitle className="text-lg">{extension.type}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold">Duration:</span>
                      <p className="text-muted-foreground">{extension.duration}</p>
                    </div>
                    <div>
                      <span className="font-semibold">Processing:</span>
                      <p className="text-muted-foreground">{extension.processing}</p>
                    </div>
                  </div>

                  <div>
                    <span className="font-semibold text-sm">Eligibility:</span>
                    <ul className="mt-2 space-y-1">
                      {extension.eligibility.map((req, idx) => (
                        <li key={idx} className="flex items-center text-xs text-muted-foreground">
                          <CheckCircle className="h-3 w-3 text-primary mr-2 flex-shrink-0" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="font-semibold text-sm">Key Documents:</span>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {extension.documents.map((doc, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {doc}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full">
                    Start Extension Process
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Extension Process</h2>
            <p className="text-lg text-muted-foreground">
              Our systematic approach ensures smooth visa extension processing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Common Required Documents</h2>
              <p className="text-lg text-muted-foreground">
                Standard documents needed for most visa extension applications
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {commonDocuments.map((document, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:border-primary/20 transition-colors">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">{document}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Important Tips */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Important Tips for Success</h2>
            <p className="text-lg text-muted-foreground">
              Key guidelines to ensure your extension application is approved
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tips.map((tip, index) => {
              const IconComponent = tip.icon;
              return (
                <Card key={index} className="hover:shadow-card transition-all duration-300">
                  <CardHeader className="text-center">
                    <IconComponent className="h-12 w-12 text-accent mx-auto mb-4" />
                    <CardTitle className="text-lg">{tip.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">{tip.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Don't Wait Until the Last Minute
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Start your visa extension process early and avoid any complications
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-visa-orange hover:bg-visa-orange/90">
                Request Extension/Renewal
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-visa-blue">
                Check Eligibility
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default VisaExtension;