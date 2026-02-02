import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, X, Star, Zap, Crown, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      icon: Star,
      price: 999,
      description: "Perfect for initial consultation",
      popular: false,
      features: [
        { text: "30-minute consultation", included: true },
        { text: "Eligibility assessment", included: true },
        { text: "Document checklist", included: true },
        { text: "Email support", included: true },
        { text: "Application filing", included: false },
        { text: "Document review", included: false },
        { text: "Interview coaching", included: false },
        { text: "Post-visa support", included: false },
      ]
    },
    {
      name: "Standard",
      icon: Zap,
      price: 4999,
      description: "Most popular for visa applications",
      popular: true,
      features: [
        { text: "60-minute consultation", included: true },
        { text: "Eligibility assessment", included: true },
        { text: "Document preparation", included: true },
        { text: "Application filing", included: true },
        { text: "Document review & correction", included: true },
        { text: "Priority email & chat support", included: true },
        { text: "Interview coaching", included: true },
        { text: "Post-visa support", included: false },
      ]
    },
    {
      name: "Premium",
      icon: Crown,
      price: 14999,
      description: "End-to-end visa assistance",
      popular: false,
      features: [
        { text: "Unlimited consultations", included: true },
        { text: "Complete application handling", included: true },
        { text: "Personal dedicated consultant", included: true },
        { text: "Embassy liaison support", included: true },
        { text: "Mock interview sessions", included: true },
        { text: "24/7 priority support", included: true },
        { text: "Post-visa settlement support", included: true },
        { text: "Money-back guarantee*", included: true },
      ]
    },
  ];

  const addons = [
    { name: "Document Translation", price: 500, per: "per page" },
    { name: "Express Processing", price: 2000, per: "additional" },
    { name: "Embassy Appointment Booking", price: 999, per: "one-time" },
    { name: "Additional Consultation", price: 499, per: "30 mins" },
    { name: "Document Attestation", price: 1500, per: "per document" },
    { name: "Travel Insurance", price: 1999, per: "per trip" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-white/20 text-white mb-4">Pricing</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Transparent Pricing</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Choose the plan that fits your needs. No hidden fees, no surprises.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => {
              const IconComponent = plan.icon;
              return (
                <Card 
                  key={index} 
                  className={`relative hover:shadow-card transition-all ${
                    plan.popular ? 'border-primary ring-2 ring-primary/20 scale-105' : ''
                  }`}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-accent">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader className="text-center">
                    <IconComponent className={`h-10 w-10 mx-auto mb-4 ${plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">₹{plan.price.toLocaleString()}</span>
                      <span className="text-muted-foreground">/application</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm">
                          {feature.included ? (
                            <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                          ) : (
                            <X className="h-4 w-4 text-gray-300 shrink-0" />
                          )}
                          <span className={feature.included ? '' : 'text-muted-foreground'}>
                            {feature.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Link to="/payment" className="w-full">
                      <Button 
                        className={`w-full ${plan.popular ? 'bg-gradient-accent' : ''}`}
                        variant={plan.popular ? 'default' : 'outline'}
                      >
                        Get Started
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Add-on Services</h2>
            <p className="text-muted-foreground">Enhance your package with additional services</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {addons.map((addon, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-sm mb-2">{addon.name}</h3>
                  <p className="text-lg font-bold text-primary">₹{addon.price}</p>
                  <p className="text-xs text-muted-foreground">{addon.per}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-green-50 border-green-200">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <Shield className="h-10 w-10 text-green-600 shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg text-green-800 mb-2">Our Guarantee</h3>
                    <p className="text-green-700 text-sm mb-4">
                      We're committed to your success. With our Premium package, if your visa application 
                      is rejected due to reasons within our control, we offer a full refund of our 
                      service fee (excluding government and third-party charges).
                    </p>
                    <p className="text-green-600 text-xs">*Terms and conditions apply. See full terms for details.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need a Custom Package?</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Contact us for customized pricing based on your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-visa-orange hover:bg-visa-orange/90">
                Get Custom Quote
              </Button>
            </Link>
            <Link to="/faq">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-visa-blue">
                View FAQs
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;
