import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { CheckCircle, Plane, MapPin, Users, Clock, Camera, Heart } from "lucide-react";
const heroImage = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop";

const Tourism = () => {
  const benefits = [
    {
      icon: Clock,
      title: "Quick Approval",
      description: "Fast-track processing for tourist visas with 72-hour approval option"
    },
    {
      icon: MapPin,
      title: "Multiple Destinations",
      description: "Access to 50+ countries with single or multiple entry options"
    },
    {
      icon: Users,
      title: "Family-Friendly Support",
      description: "Special assistance for family applications and group bookings"
    }
  ];

  const destinations = [
    {
      country: "United States",
      image: "🗽",
      duration: "Up to 6 months",
      processing: "5-7 days",
      highlights: ["Multiple entry", "Tourism & Business", "Family visits"]
    },
    {
      country: "United Kingdom",
      image: "🏰",
      duration: "Up to 6 months",
      processing: "15-20 days",
      highlights: ["Standard visitor", "Family visits", "Short-term study"]
    },
    {
      country: "Schengen Zone",
      image: "🇪🇺",
      duration: "Up to 90 days",
      processing: "10-15 days",
      highlights: ["26 countries", "Tourism", "Business meetings"]
    },
    {
      country: "Canada",
      image: "🍁",
      duration: "Up to 6 months",
      processing: "7-14 days",
      highlights: ["eTA available", "Family visits", "Tourism"]
    },
    {
      country: "Australia",
      image: "🦘",
      duration: "Up to 12 months",
      processing: "5-10 days",
      highlights: ["Multiple entry", "Tourism", "Family visits"]
    },
    {
      country: "Japan",
      image: "🗾",
      duration: "Up to 90 days",
      processing: "3-5 days",
      highlights: ["Tourism", "Business", "Short-term"]
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Choose Destination",
      description: "Select your travel destination and visa type",
      icon: MapPin
    },
    {
      step: "02",
      title: "Prepare Documents",
      description: "Gather required documents with our checklist",
      icon: CheckCircle
    },
    {
      step: "03",
      title: "Submit Application",
      description: "Complete application with our expert review",
      icon: Plane
    },
    {
      step: "04",
      title: "Travel & Enjoy",
      description: "Get visa approval and start your journey",
      icon: Heart
    }
  ];

  const documents = [
    "Valid Passport (6+ months validity)",
    "Completed Visa Application Form",
    "Recent Passport-Size Photographs",
    "Travel Itinerary & Hotel Bookings",
    "Flight Reservations",
    "Bank Statements (3-6 months)",
    "Employment Letter & Salary Certificate",
    "Travel Insurance",
    "Purpose of Visit Letter",
    "Invitation Letter (if applicable)"
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <HeroSection
        title="Travel & Tourism Visas"
        subtitle="Your Passport to Amazing Adventures"
        description="Make your dream vacation a reality with hassle-free tourist visa processing. Quick approvals, multiple destinations, and family-friendly support."
        backgroundImage={heroImage}
        ctaText="Apply for Tourist Visa"
      />

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Our Tourism Visa Services?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We make travel dreams come true with fast, reliable visa processing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="text-center hover:shadow-card transition-all duration-300">
                  <CardHeader>
                    <IconComponent className="h-12 w-12 text-primary mx-auto mb-4" />
                    <CardTitle>{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{benefit.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Destinations</h2>
            <p className="text-lg text-muted-foreground">
              Explore the world with our comprehensive visa services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((destination, index) => (
              <Card key={index} className="hover:shadow-card transition-all duration-300 group">
                <CardHeader>
                  <div className="text-6xl text-center mb-4">{destination.image}</div>
                  <CardTitle className="text-xl text-center">{destination.country}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold">Duration:</span>
                      <p className="text-muted-foreground">{destination.duration}</p>
                    </div>
                    <div>
                      <span className="font-semibold">Processing:</span>
                      <p className="text-muted-foreground">{destination.processing}</p>
                    </div>
                  </div>
                  <div>
                    <span className="font-semibold text-sm">Highlights:</span>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {destination.highlights.map((highlight, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full group-hover:bg-primary transition-colors">
                    Apply Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple 4-Step Process</h2>
            <p className="text-lg text-muted-foreground">
              Get your tourist visa in just a few easy steps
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
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Required Documents</h2>
              <p className="text-lg text-muted-foreground">
                Standard documents needed for most tourist visa applications
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {documents.map((document, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:border-primary/20 transition-colors bg-background">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">{document}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-start space-x-3">
                <Camera className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Document Requirements May Vary</h4>
                  <p className="text-blue-700 dark:text-blue-200 text-sm">
                    Specific requirements may differ based on your destination country, nationality, and purpose of visit.
                    Our experts will provide a personalized checklist for your application.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready for Your Next Adventure?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Let us handle your visa while you plan the perfect trip
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-visa-orange hover:bg-visa-orange/90">
                Apply for Tourist Visa
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-visa-blue">
                Check Visa Requirements
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Tourism;