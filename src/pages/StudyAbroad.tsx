import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle, BookOpen, Globe, Users, FileText, Clock, ArrowRight } from "lucide-react";
const heroImage = "https://images.unsplash.com/photo-1523050853051-f756bad02cfb?q=80&w=2070&auto=format&fit=crop";

const StudyAbroad = () => {
  const benefits = [
    {
      icon: Globe,
      title: "Top Universities Worldwide",
      description: "Access to partner universities in USA, UK, Canada, Australia, and Europe"
    },
    {
      icon: CheckCircle,
      title: "Smooth Visa Process",
      description: "Streamlined application process with 95% success rate for student visas"
    },
    {
      icon: Users,
      title: "Dedicated Support Team",
      description: "Personal visa consultant assigned to guide you through every step"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "University Application",
      description: "Choose your program and apply to partner universities with our guidance"
    },
    {
      step: "02",
      title: "Admission Confirmation",
      description: "Receive acceptance letter and prepare for visa application"
    },
    {
      step: "03",
      title: "Visa Application",
      description: "Submit complete visa application with all required documents"
    },
    {
      step: "04",
      title: "Travel Preparation",
      description: "Get visa approval and prepare for your academic journey abroad"
    }
  ];

  const documents = [
    "Valid Passport (minimum 6 months validity)",
    "Acceptance Letter from University",
    "Financial Proof (Bank Statements/Sponsorship)",
    "Academic Transcripts & Certificates",
    "English Proficiency Test Scores (IELTS/TOEFL)",
    "Statement of Purpose (SOP)",
    "Letters of Recommendation",
    "Medical Examination Reports",
    "Passport Size Photographs",
    "Visa Application Form (completed)"
  ];

  const faqs = [
    {
      question: "How long does the student visa process take?",
      answer: "Typically 4-8 weeks depending on the country. We recommend starting the process 3-4 months before your intended start date."
    },
    {
      question: "What is the minimum financial requirement?",
      answer: "This varies by country and university. Generally, you need to show funds covering tuition fees plus living expenses for at least one year."
    },
    {
      question: "Can I work while studying abroad?",
      answer: "Most countries allow part-time work (15-20 hours/week) for international students. Specific regulations vary by country and visa type."
    },
    {
      question: "What if my visa application is rejected?",
      answer: "We provide complete support including appeal assistance and reapplication guidance. Our high success rate minimizes this risk."
    },
    {
      question: "Do you help with accommodation?",
      answer: "Yes, we provide guidance on university accommodation, private housing, and homestay options in your destination country."
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <HeroSection
        title="Study Abroad Visas"
        subtitle="Achieve Your Academic Dreams"
        description="Get expert guidance for student visas to top universities worldwide. From application to arrival, we're with you every step of the way."
        backgroundImage={heroImage}
        ctaText="Apply for Study Visa"
      />

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Our Study Visa Services?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We make studying abroad accessible and stress-free with comprehensive support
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

      {/* Process Timeline */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Step-by-Step Process</h2>
            <p className="text-lg text-muted-foreground">
              Our streamlined process ensures your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center font-bold mb-4 mx-auto">
                  {step.step}
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute top-6 -right-4 h-6 w-6 text-primary" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Required */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Required Documents</h2>
              <p className="text-lg text-muted-foreground">
                Ensure you have all necessary documents for a smooth application process
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {documents.map((document, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:border-primary/20 transition-colors">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">{document}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-muted-foreground">
                Get answers to common questions about study abroad visas
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg px-6">
                  <AccordionTrigger className="text-left font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Academic Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Get expert guidance and increase your chances of visa approval
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-visa-orange hover:bg-visa-orange/90">
                Apply for Study Visa
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-visa-blue">
                Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default StudyAbroad;