import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Home, Users, Globe, Star, Trophy, Heart } from "lucide-react";
const heroImage = "https://images.unsplash.com/photo-1436491865332-7a61a109c05d?q=80&w=2070&auto=format&fit=crop";

const Immigration = () => {
  const services = [
    {
      title: "Permanent Residency Applications",
      icon: Home,
      description: "Complete assistance with PR applications for various countries including processing, documentation, and legal guidance.",
      features: ["Express Entry Systems", "Provincial Nominee Programs", "Skilled Immigration", "Investment Immigration"],
      countries: ["Canada", "Australia", "New Zealand", "UK"]
    },
    {
      title: "Green Card Support",
      icon: Users,
      description: "Comprehensive support for US Green Card applications through family, employment, or investment pathways.",
      features: ["Family-based Green Cards", "Employment-based Applications", "EB-5 Investment Program", "Diversity Lottery"],
      countries: ["United States"]
    },
    {
      title: "Citizenship Guidance",
      icon: Globe,
      description: "Expert guidance through the naturalization process and citizenship requirements for your target country.",
      features: ["Citizenship Tests Prep", "Application Assistance", "Document Preparation", "Interview Coaching"],
      countries: ["Multiple Countries"]
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Initial Assessment",
      description: "Comprehensive evaluation of your profile, eligibility, and best immigration pathways",
      details: ["Profile evaluation", "Points calculation", "Pathway recommendations", "Timeline planning"]
    },
    {
      step: "02",
      title: "Strategy Development",
      description: "Customized immigration strategy based on your goals, timeline, and circumstances",
      details: ["Document checklist", "Application strategy", "Timeline optimization", "Risk mitigation"]
    },
    {
      step: "03",
      title: "Application Preparation",
      description: "Complete preparation and submission of your immigration application with expert review",
      details: ["Document collection", "Forms completion", "Legal review", "Application submission"]
    },
    {
      step: "04",
      title: "Settlement Support",
      description: "Ongoing support through the process and assistance with settlement in your new country",
      details: ["Application tracking", "Settlement guidance", "Post-landing services", "Ongoing support"]
    }
  ];

  const testimonials = [
    {
      name: "The Johnson Family",
      country: "Canada",
      program: "Express Entry",
      story: "VisaExpert made our Canadian immigration dream come true. Their expertise in Express Entry helped us achieve permanent residency within 8 months.",
      image: "👨‍👩‍👧‍👦",
      rating: 5
    },
    {
      name: "Dr. Priya Sharma",
      country: "Australia",
      program: "Skilled Independent",
      story: "The team's knowledge of Australian immigration was exceptional. They guided me through every step of my skilled visa application.",
      image: "👩‍⚕️",
      rating: 5
    },
    {
      name: "Martinez Family",
      country: "United States",
      program: "EB-5 Investment",
      story: "Professional and thorough service for our EB-5 application. We're now proud permanent residents of the United States.",
      image: "👨‍👩‍👦‍👦",
      rating: 5
    }
  ];

  const consultationBenefits = [
    {
      icon: Star,
      title: "Expert Assessment",
      description: "Detailed evaluation of your immigration prospects and best pathways"
    },
    {
      icon: Trophy,
      title: "Success Strategy",
      description: "Customized immigration strategy to maximize your chances of success"
    },
    {
      icon: Heart,
      title: "Ongoing Support",
      description: "Continuous guidance from application to successful settlement"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <HeroSection
        title="Immigration Consultation"
        subtitle="Your Path to Permanent Residency"
        description="Expert guidance for permanent residency and immigration success. From initial assessment to settlement, we're with you every step of your immigration journey."
        backgroundImage={heroImage}
        ctaText="Book a Free Consultation"
      />

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Immigration Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive immigration services to help you achieve permanent residency and citizenship
            </p>
          </div>

          <div className="space-y-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="hover:shadow-card transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                        <CardDescription className="text-muted-foreground">
                          {service.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Services Included:</h4>
                        <ul className="space-y-2">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Available for:</h4>
                        <div className="flex flex-wrap gap-2">
                          {service.countries.map((country, idx) => (
                            <Badge key={idx} variant="secondary">
                              {country}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation Process */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Consultation Process</h2>
            <p className="text-lg text-muted-foreground">
              Systematic approach to immigration success
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {processSteps.map((step, index) => (
              <Card key={index} className="hover:shadow-card transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{step.step}</span>
                    </div>
                    <div>
                      <CardTitle className="text-lg">{step.title}</CardTitle>
                      <CardDescription>{step.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle className="h-3 w-3 text-primary mr-2 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-lg text-muted-foreground">
              Real families who achieved their immigration dreams with our help
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-card transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl">{testimonial.image}</div>
                    <div>
                      <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                      <CardDescription>
                        {testimonial.country} • {testimonial.program}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground italic mb-4">
                    "{testimonial.story}"
                  </p>
                  <div className="flex items-center">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Benefits */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Book a Consultation?</h2>
            <p className="text-lg text-muted-foreground">
              Get personalized guidance from immigration experts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {consultationBenefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="text-center hover:shadow-card transition-all duration-300">
                  <CardHeader>
                    <IconComponent className="h-12 w-12 text-accent mx-auto mb-4" />
                    <CardTitle className="text-lg">{benefit.title}</CardTitle>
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Immigration Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Book a free consultation and take the first step towards your new life abroad
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-visa-orange hover:bg-visa-orange/90">
                Book a Free Consultation
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-visa-blue">
                Download Immigration Guide
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Immigration;