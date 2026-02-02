import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import MotionBrandWall from "@/components/MotionBrandWall";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Users, Globe, Clock, Star, ArrowRight, Award, Shield, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "@/assets/logo.png";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const Index = () => {
  const services = [
    {
      title: "Overseas Education",
      description: "Expert guidance for admissions and visas to top-tier global universities.",
      icon: "🎓",
      link: "/study-abroad",
      features: ["University Admissions", "Scholarship Guidance", "Visa Processing"]
    },
    {
      title: "Global Employment",
      description: "Connecting skilled professionals with top-tier international career opportunities.",
      icon: "💼",
      link: "/work-business",
      features: ["Job Placement Support", "Resume Assistance", "Sponsorship Help"]
    },
    {
      title: "Software & AI Training",
      description: "Master the future with professional certifications in Software Development and AI.",
      icon: "🤖",
      link: "/software-ai",
      features: ["Industry-Ready Training", "Expert Mentorship", "Placement Assistance"]
    },
    {
      title: "Business Consulting",
      description: "Recognized among the top 10 consultants for industry-leading business solutions.",
      icon: "📊",
      link: "/business-consulting",
      features: ["Strategic Planning", "Market Growth", "Operations Optimization"]
    },
    {
      title: "Document Services",
      description: "Official document authentication and professional embassy attestation.",
      icon: "📋",
      link: "/documents",
      features: ["Embassy Attestation", "Authentication", "Translation"]
    },
    {
      title: "Global Immigration",
      description: "Comprehensive path to permanent residency and citizenship worldwide.",
      icon: "🏠",
      link: "/immigration",
      features: ["PR Applications", "Citizen Pathways", "Legal Guidance"]
    }
  ];

  const stats = [
    { label: "Success Stories", value: "25,000+", icon: CheckCircle },
    { label: "Sectors Covered", value: "All Industries", icon: Globe },
    { label: "Happy Clients", value: "15,000+", icon: Users },
    { label: "Years Excellence", value: "10+", icon: Clock }
  ];

  const features = [
    {
      icon: Award,
      title: "Multi-Industry Experts",
      description: "Industry leaders in Education, Employment, Software, AI, and Business Strategy."
    },
    {
      icon: Shield,
      title: "Top 10 Ranked",
      description: "Ranked among the top 10 business consultants globally across all major industries."
    },
    {
      icon: Heart,
      title: "Holistic Solutions",
      description: "End-to-end support for personal, professional, and business growth."
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={index}
                  className="text-center"
                  {...fadeInUp}
                  transition={{ delay: index * 0.1 }}
                >
                  <IconComponent className="h-8 w-8 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brand Wall */}
      <MotionBrandWall />

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Professional Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From individual career growth to enterprise-level business consulting,
              we provide the expertise to help you stay ahead.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-card transition-all duration-300 border-border hover:border-primary/20 h-full">
                  <CardHeader>
                    <div className="text-4xl mb-4">{service.icon}</div>
                    <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-primary mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link to={service.link}>
                      <Button className="w-full group-hover:bg-primary transition-colors">
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            {...fadeInUp}
          >
            <img src={logo} alt="Mannava Consultancy" className="h-40 w-auto mx-auto mb-8" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Mannava Consultancy?
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto">
              We're committed to making your journey smooth and successful
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="text-center p-6"
                  {...fadeInUp}
                  transition={{ delay: index * 0.1 }}
                >
                  <IconComponent className="h-12 w-12 text-visa-orange mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-blue-100">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
          <motion.div
            className="text-center mt-12"
            {...fadeInUp}
          >
            <Link to="/contact">
              <Button size="lg" className="bg-visa-orange hover:bg-visa-orange/90 text-white font-bold px-8">
                Get Free Consultation
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="bg-secondary rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
            {...fadeInUp}
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              <img src={logo} alt="Mannava Consultancy" className="h-32 w-auto" />
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-2">Ready to Start Your Success Journey?</h2>
                <p className="text-muted-foreground">Partner with industry leaders in education and business consulting.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Link to="/register">
                <Button size="lg" className="bg-gradient-accent text-white font-bold">
                  Create Account
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="font-bold">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
