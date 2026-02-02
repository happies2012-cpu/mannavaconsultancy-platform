import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, FileText, Shield, Globe, Clock, Award, Stamp } from "lucide-react";
const heroImage = "https://images.unsplash.com/photo-1586282391129-59a998fd03d0?q=80&w=2070&auto=format&fit=crop";

const Documents = () => {
  const services = [
    {
      title: "Document Authentication",
      icon: Shield,
      description: "Official verification of document authenticity by government authorities",
      features: ["Government verification", "Official seals & stamps", "Legal authentication"],
      timeframe: "3-7 business days"
    },
    {
      title: "Embassy Attestation",
      icon: Globe,
      description: "Diplomatic authentication for international document acceptance",
      features: ["Embassy verification", "Consular stamps", "International validity"],
      timeframe: "7-15 business days"
    },
    {
      title: "Translation Services",
      icon: FileText,
      description: "Certified translation of documents into required languages",
      features: ["Certified translations", "Multiple languages", "Legal accuracy"],
      timeframe: "2-5 business days"
    }
  ];

  const documentTypes = {
    educational: [
      "Degree Certificates",
      "Transcripts & Mark sheets",
      "School Leaving Certificates",
      "Diploma Certificates",
      "Professional Certifications",
      "Training Certificates"
    ],
    business: [
      "Company Registration",
      "MOA & AOA Documents",
      "Financial Statements",
      "Tax Clearance",
      "Trade Licenses",
      "ISO Certificates"
    ],
    legal: [
      "Birth Certificates",
      "Marriage Certificates",
      "Death Certificates",
      "Divorce Decrees",
      "Adoption Papers",
      "Power of Attorney"
    ],
    identity: [
      "Passport Copies",
      "National ID Cards",
      "Driving Licenses",
      "Voter ID Cards",
      "PAN Cards",
      "Aadhaar Cards"
    ]
  };

  const processSteps = [
    {
      step: "01",
      title: "Document Submission",
      description: "Submit your documents through our secure portal or visit our office",
      icon: FileText
    },
    {
      step: "02",
      title: "Verification Process",
      description: "Our experts verify documents and initiate the attestation process",
      icon: Shield
    },
    {
      step: "03",
      title: "Official Attestation",
      description: "Documents are processed through relevant government departments",
      icon: Stamp
    },
    {
      step: "04",
      title: "Secure Delivery",
      description: "Attested documents are securely delivered to your address",
      icon: Award
    }
  ];

  const trustBadges = [
    {
      icon: Shield,
      title: "100% Secure",
      description: "End-to-end encryption for document security"
    },
    {
      icon: Award,
      title: "Government Recognized",
      description: "Authorized by relevant government departments"
    },
    {
      icon: Clock,
      title: "Fast Processing",
      description: "Expedited services available for urgent needs"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <HeroSection
        title="Document Verification & Attestation"
        subtitle="Trusted Authentication Services"
        description="Get your documents officially verified and attested for international use. Government-recognized authentication with secure handling and fast processing."
        backgroundImage={heroImage}
        ctaText="Get Your Documents Verified"
      />

      {/* Services Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Authentication Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive document verification and attestation services for all your international needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="hover:shadow-card transition-all duration-300 border-border hover:border-primary/20">
                  <CardHeader className="text-center">
                    <IconComponent className="h-12 w-12 text-primary mx-auto mb-4" />
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <span className="font-semibold text-sm">Features:</span>
                        <ul className="mt-2 space-y-1">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-sm text-muted-foreground">
                              <CheckCircle className="h-3 w-3 text-primary mr-2 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="pt-2 border-t">
                        <span className="font-semibold text-sm">Processing Time:</span>
                        <Badge variant="outline" className="ml-2">{service.timeframe}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Supported Documents */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Supported Documents</h2>
            <p className="text-lg text-muted-foreground">
              We handle verification and attestation for all types of documents
            </p>
          </div>

          <Tabs defaultValue="educational" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="educational">Educational</TabsTrigger>
              <TabsTrigger value="business">Business</TabsTrigger>
              <TabsTrigger value="legal">Legal</TabsTrigger>
              <TabsTrigger value="identity">Identity</TabsTrigger>
            </TabsList>

            {Object.entries(documentTypes).map(([category, docs]) => (
              <TabsContent key={category} value={category} className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="capitalize">{category} Documents</CardTitle>
                    <CardDescription>
                      Professional verification and attestation for {category} documents
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {docs.map((doc, index) => (
                        <div key={index} className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:border-primary/20 transition-colors">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="text-sm">{doc}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Verification Process</h2>
            <p className="text-lg text-muted-foreground">
              Simple, secure, and transparent process from submission to delivery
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

      {/* Trust Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Trust Us With Your Documents?</h2>
            <p className="text-lg text-muted-foreground">
              Security, reliability, and official recognition you can count on
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trustBadges.map((badge, index) => {
              const IconComponent = badge.icon;
              return (
                <Card key={index} className="text-center hover:shadow-card transition-all duration-300">
                  <CardHeader>
                    <IconComponent className="h-12 w-12 text-accent mx-auto mb-4" />
                    <CardTitle className="text-lg">{badge.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{badge.description}</CardDescription>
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
              Need Document Verification?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Get your documents officially verified and attested with our trusted services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-visa-orange hover:bg-visa-orange/90">
                Get Your Documents Verified
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-visa-blue">
                Request Quote
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Documents;