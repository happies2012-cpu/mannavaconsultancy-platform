import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, Clock, Users, Heart, Coffee, Laptop, GraduationCap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Careers = () => {
  const openPositions = [
    {
      title: "Senior Immigration Consultant",
      department: "Consulting",
      location: "Hyderabad",
      type: "Full-time",
      experience: "5+ years",
      description: "Lead client consultations and manage complex immigration cases for PR and citizenship applications."
    },
    {
      title: "Student Visa Counselor",
      department: "Study Abroad",
      location: "Hyderabad",
      type: "Full-time",
      experience: "2+ years",
      description: "Guide students through university applications and visa processes for international education."
    },
    {
      title: "Documentation Specialist",
      department: "Operations",
      location: "Hyderabad",
      type: "Full-time",
      experience: "1+ years",
      description: "Handle document verification, attestation, and application preparation for visa processing."
    },
    {
      title: "Client Relations Executive",
      department: "Customer Success",
      location: "Hyderabad",
      type: "Full-time",
      experience: "2+ years",
      description: "Manage client communications, follow-ups, and ensure excellent customer experience."
    },
    {
      title: "Digital Marketing Executive",
      department: "Marketing",
      location: "Hyderabad / Remote",
      type: "Full-time",
      experience: "2+ years",
      description: "Drive digital marketing initiatives, manage social media, and generate quality leads."
    },
    {
      title: "Trainee Consultant",
      department: "Consulting",
      location: "Hyderabad",
      type: "Full-time",
      experience: "Freshers",
      description: "Entry-level position for graduates interested in building a career in immigration consulting."
    },
  ];

  const benefits = [
    { icon: Heart, title: "Health Insurance", description: "Comprehensive health coverage for you and family" },
    { icon: Coffee, title: "Free Meals", description: "Complimentary lunch and snacks at office" },
    { icon: Laptop, title: "Remote Work", description: "Flexible work-from-home options" },
    { icon: GraduationCap, title: "Learning & Development", description: "Training programs and certifications" },
    { icon: Users, title: "Great Team", description: "Collaborative and supportive work environment" },
    { icon: Clock, title: "Work-Life Balance", description: "Flexible hours and paid time off" },
  ];

  const values = [
    "Client-First Approach",
    "Integrity & Transparency",
    "Continuous Learning",
    "Team Collaboration",
    "Excellence in Service",
    "Innovation & Improvement"
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-white/20 text-white mb-4">Careers</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Join Our Team</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Be part of a team that helps people achieve their international dreams. 
            We're looking for passionate individuals to grow with us.
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Work at Mannava Consultancy?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We believe in nurturing talent and creating an environment where everyone can thrive.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="text-center hover:shadow-card transition-all">
                  <CardContent className="pt-6">
                    <IconComponent className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold text-sm mb-1">{benefit.title}</h3>
                    <p className="text-xs text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-12 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {values.map((value, index) => (
              <Badge key={index} variant="outline" className="text-sm py-2 px-4">
                {value}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Open Positions</h2>
            <p className="text-muted-foreground">Find your perfect role and grow with us</p>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            {openPositions.map((position, index) => (
              <Card key={index} className="hover:shadow-card transition-all">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg">{position.title}</h3>
                        <Badge variant="secondary">{position.department}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{position.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" /> {position.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" /> {position.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" /> {position.experience}
                        </span>
                      </div>
                    </div>
                    <Button className="shrink-0">
                      Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Hiring Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Apply Online", description: "Submit your resume and application" },
              { step: "02", title: "Initial Screening", description: "HR review and phone interview" },
              { step: "03", title: "Technical Round", description: "Skills assessment with the team" },
              { step: "04", title: "Final Interview", description: "Meet the leadership team" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Don't See the Right Role?</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <a href="mailto:careers@mannavaconsultants.com">
            <Button size="lg" className="bg-visa-orange hover:bg-visa-orange/90">
              Send Your Resume
            </Button>
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Careers;
