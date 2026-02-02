import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Users, Globe, Clock, Star, Award, Shield, Heart, Target, Eye, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "@/assets/logo.png";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const About = () => {
  const stats = [
    { label: "Years Experience", value: "10+", icon: Clock },
    { label: "Successful Applications", value: "25,000+", icon: CheckCircle },
    { label: "Countries Covered", value: "50+", icon: Globe },
    { label: "Happy Clients", value: "15,000+", icon: Users },
    { label: "Success Rate", value: "98%", icon: Star },
    { label: "Team Members", value: "50+", icon: Award },
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust & Integrity",
      description: "We maintain the highest standards of honesty and transparency in all our dealings."
    },
    {
      icon: Heart,
      title: "Client-Centric",
      description: "Your success is our priority. We go above and beyond to ensure your satisfaction."
    },
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for excellence in every application we handle, ensuring the best outcomes."
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We continuously improve our processes to provide faster, more efficient services."
    },
  ];

  const timeline = [
    { year: "2014", title: "Founded", description: "Mannava Consultancy was established in Hyderabad with a vision to simplify visa processes." },
    { year: "2016", title: "Expansion", description: "Expanded services to cover 25+ countries and opened second branch." },
    { year: "2018", title: "10,000+ Clients", description: "Reached milestone of 10,000 successful visa applications." },
    { year: "2020", title: "Digital Transformation", description: "Launched online portal for seamless application tracking." },
    { year: "2022", title: "National Recognition", description: "Received 'Best Immigration Consultants' award." },
    { year: "2024", title: "25,000+ Success Stories", description: "Continuing to help dreams come true with 98% success rate." },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            src={logo}
            alt="Mannava Consultancy"
            className="h-48 w-auto mx-auto mb-8"
          />
          <motion.h1
            {...fadeInUp}
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-4"
          >
            About Mannava Consultancy
          </motion.h1>
          <motion.p
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto"
          >
            Your global partner for Overseas Education, Employment, AI & Software Training,
            and Top 10 Industry Consulting. Turning dreams into reality since 2014.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="pt-6">
                    <IconComponent className="h-6 w-6 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">Our Story</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">A Decade of Making Dreams Come True</h2>
            </div>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed mb-6">
                Founded in 2014 in Hyderabad, Mannava Consultancy began with a simple mission: to make
                international visa processes accessible, transparent, and stress-free for everyone.
                What started as a small team of passionate immigration experts has grown into one of
                India's most trusted visa and immigration consultancy firms.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                Over the past decade, we've helped more than 25,000 individuals and families achieve
                their dreams of studying, working, traveling, and settling abroad. Our 98% success rate
                is a testament to our expertise, dedication, and personalized approach to every application.
              </p>
              <p className="text-lg leading-relaxed">
                Today, we serve clients across India and provide comprehensive visa services for 50+
                countries. Our team of 50+ immigration experts brings together decades of combined
                experience in navigating complex visa requirements and immigration laws.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-primary/20">
              <CardHeader>
                <Eye className="h-10 w-10 text-primary mb-4" />
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To be the most trusted and preferred visa consultancy partner, empowering individuals
                  worldwide to achieve their international dreams through ethical, efficient, and
                  innovative services.
                </p>
              </CardContent>
            </Card>
            <Card className="border-accent/20">
              <CardHeader>
                <Target className="h-10 w-10 text-accent mb-4" />
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To provide comprehensive, personalized, and result-oriented visa and immigration
                  services that simplify the complex process and maximize success rates for our clients
                  across the globe.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-card transition-all">
                  <CardHeader>
                    <IconComponent className="h-12 w-12 text-primary mx-auto mb-4" />
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{value.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-muted-foreground">Key milestones in our growth story</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary/20" />
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center mb-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card>
                      <CardContent className="pt-6">
                        <Badge className="mb-2">{item.year}</Badge>
                        <h3 className="font-bold text-lg">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="w-4 h-4 bg-primary rounded-full z-10" />
                  <div className="w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of successful applicants who trusted Mannava Consultancy with their dreams.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-visa-orange hover:bg-visa-orange/90">
                Get Free Consultation
              </Button>
            </Link>
            <Link to="/team">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-visa-blue">
                Meet Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
