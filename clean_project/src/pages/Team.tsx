import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Linkedin, Mail, Award } from "lucide-react";
import { Link } from "react-router-dom";

const Team = () => {
  const leadership = [
    {
      name: "Rajesh Mannava",
      role: "Founder & CEO",
      image: "👨‍💼",
      bio: "10+ years of experience in immigration consulting. Founded Mannava Consultancy with a vision to simplify visa processes.",
      linkedin: "#",
      expertise: ["Strategic Planning", "Immigration Law", "Business Development"]
    },
    {
      name: "Priya Sharma",
      role: "Director of Operations",
      image: "👩‍💼",
      bio: "Former immigration officer with deep knowledge of visa processes across 30+ countries.",
      linkedin: "#",
      expertise: ["Operations", "Compliance", "Team Leadership"]
    },
    {
      name: "Vikram Reddy",
      role: "Head of Student Services",
      image: "👨‍🎓",
      bio: "Helped over 5,000 students achieve their dream of studying abroad at top universities.",
      linkedin: "#",
      expertise: ["Study Visas", "University Relations", "Student Counseling"]
    },
  ];

  const experts = [
    { name: "Anita Desai", role: "Senior Immigration Consultant", specialty: "Canada & Australia PR", image: "👩‍⚕️" },
    { name: "Mohammed Ali", role: "Work Visa Specialist", specialty: "H1-B & Skilled Worker Visas", image: "👨‍💻" },
    { name: "Lakshmi Nair", role: "Documentation Expert", specialty: "Document Verification", image: "👩‍🏫" },
    { name: "Suresh Kumar", role: "Business Visa Consultant", specialty: "Investor & Business Visas", image: "👨‍💼" },
    { name: "Deepa Joshi", role: "Student Counselor", specialty: "UK & USA Universities", image: "👩‍🎓" },
    { name: "Rahul Verma", role: "Tourist Visa Expert", specialty: "Schengen & Transit Visas", image: "🧳" },
    { name: "Kavitha Rao", role: "Legal Advisor", specialty: "Immigration Law", image: "⚖️" },
    { name: "Arun Prasad", role: "Client Relations Manager", specialty: "Customer Success", image: "🤝" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-white/20 text-white mb-4">Our Team</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Meet the Experts</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Dedicated professionals committed to making your visa journey smooth and successful.
          </p>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Leadership Team</h2>
            <p className="text-muted-foreground">The visionaries driving our success</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-card transition-all overflow-hidden">
                <CardHeader className="pb-0">
                  <div className="text-8xl mb-4">{member.image}</div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">{member.role}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {member.expertise.map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">{skill}</Badge>
                    ))}
                  </div>
                  <div className="flex justify-center gap-4 pt-4">
                    <a href={member.linkedin} className="text-muted-foreground hover:text-primary transition-colors">
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                      <Mail className="h-5 w-5" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Consultants */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Expert Consultants</h2>
            <p className="text-muted-foreground">Specialized professionals ready to assist you</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {experts.map((expert, index) => (
              <Card key={index} className="text-center hover:shadow-card transition-all">
                <CardContent className="pt-6">
                  <div className="text-5xl mb-3">{expert.image}</div>
                  <h3 className="font-semibold">{expert.name}</h3>
                  <p className="text-sm text-primary">{expert.role}</p>
                  <p className="text-xs text-muted-foreground mt-2">{expert.specialty}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications & Achievements</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { title: "ICCRC Certified", description: "Registered Immigration Consultants" },
              { title: "ISO 9001:2015", description: "Quality Management Certified" },
              { title: "Best Consultants 2023", description: "Industry Recognition Award" },
            ].map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <Award className="h-12 w-12 text-visa-orange mx-auto mb-4" />
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Team</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals passionate about helping others achieve their dreams.
          </p>
          <Link to="/careers">
            <Button size="lg" className="bg-visa-orange hover:bg-visa-orange/90">
              View Open Positions
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
