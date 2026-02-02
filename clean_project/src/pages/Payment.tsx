import { useState } from "react";
import Layout from "@/components/Layout";
import UPIPayment from "@/components/UPIPayment";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, CreditCard, Smartphone, Building2, Shield, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Payment = () => {
  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  const pricingPlans = [
    {
      id: 1,
      name: "Basic Consultation",
      price: 999,
      features: ["30-minute consultation", "Eligibility assessment", "Document checklist", "Email support"]
    },
    {
      id: 2,
      name: "Standard Package",
      price: 4999,
      popular: true,
      features: ["Complete visa assistance", "Document preparation", "Application review", "Interview coaching", "Priority support"]
    },
    {
      id: 3,
      name: "Premium Package",
      price: 14999,
      features: ["End-to-end assistance", "Personal consultant", "Embassy liaison", "Post-visa support", "24/7 priority support", "Money-back guarantee"]
    }
  ];

  const paymentMethods = [
    { id: "upi", name: "UPI Payment", icon: Smartphone, description: "Pay using GPay, PhonePe, Paytm" },
    { id: "card", name: "Credit/Debit Card", icon: CreditCard, description: "Visa, Mastercard, RuPay" },
    { id: "netbanking", name: "Net Banking", icon: Building2, description: "All major banks supported" },
  ];

  return (
    <Layout>
      <section className="py-12 bg-secondary/30 min-h-screen">
        <div className="container mx-auto px-4">
          <Link to="/dashboard" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Pricing Plans */}
            <div className="lg:col-span-2">
              <h1 className="text-3xl font-bold mb-2">Choose Your Plan</h1>
              <p className="text-muted-foreground mb-6">Select the package that best fits your needs</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {pricingPlans.map((plan) => (
                  <Card 
                    key={plan.id}
                    className={`cursor-pointer transition-all hover:shadow-card ${
                      selectedPlan === plan.id ? 'ring-2 ring-primary border-primary' : ''
                    } ${plan.popular ? 'relative' : ''}`}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    {plan.popular && (
                      <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-accent">
                        Most Popular
                      </Badge>
                    )}
                    <CardHeader className="text-center">
                      <CardTitle className="text-lg">{plan.name}</CardTitle>
                      <div className="mt-4">
                        <span className="text-3xl font-bold">₹{plan.price.toLocaleString()}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Payment Methods */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                  <CardDescription>Choose how you'd like to pay</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={selectedMethod} onValueChange={setSelectedMethod}>
                    <div className="space-y-4">
                      {paymentMethods.map((method) => {
                        const IconComponent = method.icon;
                        return (
                          <div 
                            key={method.id}
                            className={`flex items-center space-x-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                              selectedMethod === method.id ? 'border-primary bg-primary/5' : 'hover:bg-secondary/50'
                            }`}
                            onClick={() => setSelectedMethod(method.id)}
                          >
                            <RadioGroupItem value={method.id} id={method.id} />
                            <IconComponent className="h-6 w-6 text-muted-foreground" />
                            <div className="flex-1">
                              <Label htmlFor={method.id} className="font-medium cursor-pointer">
                                {method.name}
                              </Label>
                              <p className="text-sm text-muted-foreground">{method.description}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Trust Badges */}
              <div className="flex items-center justify-center gap-8 mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 text-green-700">
                  <Shield className="h-5 w-5" />
                  <span className="text-sm font-medium">100% Secure Payment</span>
                </div>
                <div className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="h-5 w-5" />
                  <span className="text-sm font-medium">SSL Encrypted</span>
                </div>
              </div>
            </div>

            {/* Payment Section */}
            <div>
              {selectedPlan && selectedMethod === "upi" ? (
                <UPIPayment 
                  amount={pricingPlans.find(p => p.id === selectedPlan)?.price || 0}
                  serviceName={pricingPlans.find(p => p.id === selectedPlan)?.name || "Service"}
                />
              ) : (
                <Card>
                  <CardHeader className="text-center">
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedPlan ? (
                      <>
                        <div className="flex justify-between">
                          <span>Selected Plan</span>
                          <span className="font-medium">
                            {pricingPlans.find(p => p.id === selectedPlan)?.name}
                          </span>
                        </div>
                        <div className="flex justify-between text-lg font-bold border-t pt-4">
                          <span>Total</span>
                          <span className="text-primary">
                            ₹{pricingPlans.find(p => p.id === selectedPlan)?.price.toLocaleString()}
                          </span>
                        </div>
                        <Button className="w-full bg-gradient-accent" size="lg" disabled={selectedMethod !== "upi"}>
                          {selectedMethod === "upi" ? "Pay with UPI" : "Coming Soon"}
                        </Button>
                        {selectedMethod !== "upi" && (
                          <p className="text-sm text-center text-muted-foreground">
                            Card and Net Banking options coming soon. Please use UPI for now.
                          </p>
                        )}
                      </>
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        Please select a plan to proceed
                      </p>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Payment;
