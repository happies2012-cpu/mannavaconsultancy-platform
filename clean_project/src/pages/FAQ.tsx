import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Search, MessageCircle, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "General", "Study Abroad", "Work Visa", "Tourism", "Immigration", "Documents", "Payments"];

  const faqs = [
    {
      category: "General",
      questions: [
        {
          q: "What services does Mannava Consultancy offer?",
          a: "We offer comprehensive visa and immigration services including study abroad visas, work visas, tourist visas, immigration consultation, document verification, and visa extensions for 50+ countries."
        },
        {
          q: "How long have you been in business?",
          a: "Mannava Consultancy was founded in 2014. With over 10 years of experience, we have successfully helped more than 25,000 clients achieve their international dreams."
        },
        {
          q: "What is your success rate?",
          a: "We maintain a 98% visa approval success rate. Our experienced team ensures thorough preparation and review of every application to maximize your chances of success."
        },
        {
          q: "Do you offer refunds if my visa is rejected?",
          a: "We offer partial refunds depending on the service package and stage of application. Please refer to our terms of service or contact our team for specific details about your case."
        },
      ]
    },
    {
      category: "Study Abroad",
      questions: [
        {
          q: "Which countries do you provide student visa services for?",
          a: "We provide student visa services for USA, UK, Canada, Australia, Germany, France, New Zealand, Ireland, Singapore, and many more countries. Contact us for the complete list."
        },
        {
          q: "What are the minimum requirements for a student visa?",
          a: "Requirements vary by country but generally include: acceptance letter from a recognized institution, proof of funds, English proficiency scores (IELTS/TOEFL), valid passport, and academic transcripts."
        },
        {
          q: "How long does the student visa process take?",
          a: "Processing times vary by country: USA (3-5 weeks), UK (3-8 weeks), Canada (4-12 weeks), Australia (4-8 weeks). We recommend starting the process 4-6 months before your intended start date."
        },
        {
          q: "Can I work while studying abroad?",
          a: "Most countries allow international students to work part-time (15-20 hours/week) during term and full-time during breaks. Specific rules vary by country and visa type."
        },
      ]
    },
    {
      category: "Work Visa",
      questions: [
        {
          q: "Do I need a job offer to apply for a work visa?",
          a: "For most countries, yes. However, some countries like Canada and Australia have skilled worker programs where you can apply without a job offer if you meet the points criteria."
        },
        {
          q: "What is the H1-B visa lottery?",
          a: "The H1-B is a US work visa for specialty occupations. Due to high demand, USCIS conducts a lottery when applications exceed the annual cap of 85,000. We can guide you through the process."
        },
        {
          q: "Can my family accompany me on a work visa?",
          a: "Yes, most work visas allow dependents (spouse and children) to accompany you. Specific rules and work rights for dependents vary by country and visa category."
        },
      ]
    },
    {
      category: "Tourism",
      questions: [
        {
          q: "How quickly can I get a tourist visa?",
          a: "Processing times vary: Schengen (2-4 weeks), USA (1-4 weeks), UK (2-3 weeks), Australia (1-4 weeks). We offer express processing for urgent travel needs."
        },
        {
          q: "What documents are needed for a tourist visa?",
          a: "Common requirements include: valid passport, completed application form, photos, travel itinerary, hotel bookings, flight reservations, bank statements, and travel insurance."
        },
        {
          q: "Can I extend my tourist visa while abroad?",
          a: "Extension policies vary by country. Some allow in-country extensions while others require you to exit and reapply. We can advise on your specific situation."
        },
      ]
    },
    {
      category: "Immigration",
      questions: [
        {
          q: "What is the difference between PR and citizenship?",
          a: "Permanent Residency (PR) grants you the right to live and work indefinitely but you remain a citizen of your home country. Citizenship makes you a full citizen with voting rights and passport of the new country."
        },
        {
          q: "How long does the Canada Express Entry process take?",
          a: "Express Entry is designed for fast processing. Once you receive an Invitation to Apply (ITA), the goal is to process applications within 6 months. The overall timeline depends on your CRS score."
        },
        {
          q: "What are the investment requirements for EB-5 visa?",
          a: "The EB-5 program requires a minimum investment of $800,000 in a Targeted Employment Area (TEA) or $1,050,000 in other areas, creating at least 10 full-time jobs."
        },
      ]
    },
    {
      category: "Documents",
      questions: [
        {
          q: "What is document attestation?",
          a: "Document attestation is the process of authenticating documents for use in foreign countries. It involves verification by relevant government departments and embassies."
        },
        {
          q: "How long does document attestation take?",
          a: "Standard processing takes 7-15 business days depending on the type of document and embassy. We offer express services for urgent requirements."
        },
        {
          q: "Which documents can be attested?",
          a: "We attest educational certificates, marriage certificates, birth certificates, commercial documents, power of attorney, and other legal documents."
        },
      ]
    },
    {
      category: "Payments",
      questions: [
        {
          q: "What payment methods do you accept?",
          a: "We accept UPI payments (GPay, PhonePe, Paytm), bank transfers, and cash payments at our office. Credit/debit card payments will be available soon."
        },
        {
          q: "Can I pay in installments?",
          a: "Yes, we offer flexible payment plans for premium packages. You can pay in 2-3 installments based on the service milestones. Contact our team for details."
        },
        {
          q: "How do I get a receipt for my payment?",
          a: "Digital receipts are automatically sent to your registered email after successful payment. You can also download receipts from your dashboard."
        },
      ]
    },
  ];

  const allFaqs = faqs.flatMap(category => 
    category.questions.map(q => ({ ...q, category: category.category }))
  );

  const filteredFaqs = allFaqs.filter(faq => {
    const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-white/20 text-white mb-4">FAQ</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Find answers to common questions about our visa and immigration services.
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search for answers..."
                className="pl-10 h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {filteredFaqs.length > 0 ? (
              <Accordion type="single" collapsible className="space-y-4">
                {filteredFaqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="border rounded-lg px-6"
                  >
                    <AccordionTrigger className="text-left font-semibold hover:no-underline">
                      <div className="flex items-start gap-3">
                        <Badge variant="secondary" className="shrink-0 mt-1">{faq.category}</Badge>
                        <span>{faq.q}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pl-20">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No FAQs found matching your search.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Still Have Questions?</CardTitle>
              <CardDescription>Our team is ready to help you with any queries</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link to="/contact">
                  <Button variant="outline" className="w-full h-auto py-6 flex flex-col gap-2">
                    <MessageCircle className="h-6 w-6" />
                    <span>Contact Form</span>
                  </Button>
                </Link>
                <a href="tel:+919951261166">
                  <Button variant="outline" className="w-full h-auto py-6 flex flex-col gap-2">
                    <Phone className="h-6 w-6" />
                    <span>+91 99512 61166</span>
                  </Button>
                </a>
                <a href="mailto:info@mannavaconsultants.com">
                  <Button variant="outline" className="w-full h-auto py-6 flex flex-col gap-2">
                    <Mail className="h-6 w-6" />
                    <span>Email Us</span>
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;
