import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Briefcase, TrendingUp, Users, Building, Star } from "lucide-react";
const heroImage = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop";

const WorkBusiness = () => {
  const successStories = [
    {
      name: "Sarah Chen",
      role: "Software Engineer",
      country: "USA",
      story: "Got my H1-B visa approved within 3 months with VisaExpert's guidance. Now working at a top tech company in Silicon Valley."
    },
    {
      name: "Ahmad Hassan",
      role: "Business Investor",
      country: "Canada",
      story: "Successfully obtained investor visa for my startup. The team helped navigate complex requirements seamlessly."
    },
    {
      name: "Maria Rodriguez",
      role: "Marketing Manager",
      country: "Australia",
      story: "Skilled migration process was smooth and stress-free. Excellent documentation support throughout."
    }
  ];

  const skilledWorkerDocs = [
    "Valid Passport",
    "Job Offer Letter",
    "Employment Contract",
    "Educational Certificates",
    "Work Experience Letters",
    "English Language Test Results",
    "Medical Examination",
    "Police Clearance Certificate",
    "Proof of Funds",
    "Skills Assessment (if required)"
  ];

  const businessDocs = [
    "Business Plan",
    "Financial Statements",
    "Investment Proof",
    "Company Registration",
    "Board Resolution",
    "Bank Statements",
    "Tax Returns",
    "Letter of Invitation",
    "Insurance Documents",
    "Business References"
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <HeroSection
        title="Work & Business Visas"
        subtitle="Advance Your Professional Career"
        description="Expert visa services for skilled workers and business investors. Turn your professional aspirations into reality with our comprehensive support."
        backgroundImage={heroImage}
        ctaText="Start Your Work Visa Application"
      />

      {/* Services Tabs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Visa Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you're a skilled professional or business investor, we have the expertise to guide you
            </p>
          </div>

          <Tabs defaultValue="skilled-worker" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="skilled-worker" className="flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                Skilled Worker Visas
              </TabsTrigger>
              <TabsTrigger value="business-investor" className="flex items-center gap-2">
                <Building className="h-4 w-4" />
                Business/Investor Visas
              </TabsTrigger>
            </TabsList>

            <TabsContent value="skilled-worker" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="border-primary/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-primary" />
                      Skilled Worker Visas
                    </CardTitle>
                    <CardDescription>
                      For professionals with job offers or in-demand skills
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold">Key Benefits:</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Path to permanent residency</li>
                        <li>• Ability to bring family members</li>
                        <li>• Work authorization immediately</li>
                        <li>• Access to social benefits</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Process Timeline:</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Job Offer Secured</span>
                          <Badge variant="outline">Week 1-4</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Document Preparation</span>
                          <Badge variant="outline">Week 5-8</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Visa Application</span>
                          <Badge variant="outline">Week 9-16</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Visa Approval</span>
                          <Badge variant="secondary">Week 16-20</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Required Documents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {skilledWorkerDocs.map((doc, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          <span className="text-sm">{doc}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="business-investor" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="border-accent/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building className="h-5 w-5 text-accent" />
                      Business/Investor Visas
                    </CardTitle>
                    <CardDescription>
                      For entrepreneurs and investors looking to establish or invest in businesses
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold">Investment Options:</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Start a new business</li>
                        <li>• Invest in existing business</li>
                        <li>• Real estate investment</li>
                        <li>• Government bonds</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Process Timeline:</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Business Plan Review</span>
                          <Badge variant="outline">Week 1-2</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Investment Preparation</span>
                          <Badge variant="outline">Week 3-8</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Application Submission</span>
                          <Badge variant="outline">Week 9-12</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Visa Approval</span>
                          <Badge variant="secondary">Week 12-24</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Required Documents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {businessDocs.map((doc, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-accent" />
                          <span className="text-sm">{doc}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-lg text-muted-foreground">
              Real professionals who achieved their dreams with our help
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <Card key={index} className="hover:shadow-card transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{story.name}</CardTitle>
                      <CardDescription>{story.role} in {story.country}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground italic">"{story.story}"</p>
                  <div className="flex items-center mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Advance Your Career?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Let our experts help you navigate the complex world of work visas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-visa-orange hover:bg-visa-orange/90">
                Start Your Work Visa Application
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-visa-blue">
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WorkBusiness;