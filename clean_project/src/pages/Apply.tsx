import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, CheckCircle, Upload, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const Apply = () => {
  const { user, profile, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    nationality: "",
    visaType: "",
    destinationCountry: "",
    travelDate: "",
    purpose: "",
    previousVisa: "",
    education: "",
    employment: "",
    additionalNotes: "",
    agreeTerms: false,
    agreePrivacy: false,
  });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login", { state: { from: { pathname: "/apply" } } });
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (profile && user) {
      const names = (profile.full_name || "").split(" ");
      setFormData(prev => ({
        ...prev,
        firstName: names[0] || "",
        lastName: names.slice(1).join(" ") || "",
        email: user.email || "",
        phone: profile.phone || "",
        nationality: profile.nationality || "",
      }));
    }
  }, [profile, user]);

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const visaTypes = [
    { value: "study", label: "Study Abroad Visa" },
    { value: "work", label: "Work Visa" },
    { value: "business", label: "Business Visa" },
    { value: "tourism", label: "Tourist Visa" },
    { value: "immigration", label: "Permanent Residency" },
    { value: "extension", label: "Visa Extension" },
    { value: "document", label: "Document Services" },
  ];

  const countries = [
    "United States", "Canada", "United Kingdom", "Australia", "Germany",
    "France", "New Zealand", "Singapore", "Ireland", "Netherlands",
    "Switzerland", "Japan", "South Korea", "UAE", "Other"
  ];

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!formData.agreeTerms || !formData.agreePrivacy) {
      toast({
        title: "Agreement Required",
        description: "Please agree to the terms and privacy policy",
        variant: "destructive",
      });
      return;
    }

    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please login to submit an application",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }

    setIsSubmitting(true);

    const { error } = await supabase.from("visa_applications").insert({
      user_id: user.id,
      visa_type: formData.visaType as "study" | "work" | "business" | "tourism" | "immigration" | "extension" | "document",
      destination_country: formData.destinationCountry,
      purpose: formData.purpose,
      travel_date: formData.travelDate || null,
      notes: formData.additionalNotes || null,
      status: "submitted",
    });

    setIsSubmitting(false);

    if (error) {
      toast({
        title: "Submission Failed",
        description: "Failed to submit your application. Please try again.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Application Submitted!",
      description: "We'll contact you within 24 hours to discuss your application.",
    });
    navigate("/dashboard");
  };

  if (authLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-12 bg-secondary/30 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Apply for Visa Services</h1>
              <p className="text-muted-foreground">Complete the form below to start your application</p>
            </div>

            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between text-sm mb-2">
                <span>Step {step} of {totalSteps}</span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
              <Progress value={progress} className="h-2" />
              <div className="flex justify-between mt-4">
                {["Personal Info", "Visa Details", "Additional Info", "Review & Submit"].map((label, idx) => (
                  <div 
                    key={idx} 
                    className={`flex items-center gap-2 text-xs ${
                      idx + 1 <= step ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      idx + 1 < step ? 'bg-primary text-primary-foreground' : 
                      idx + 1 === step ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                    }`}>
                      {idx + 1 < step ? <CheckCircle className="h-4 w-4" /> : idx + 1}
                    </div>
                    <span className="hidden md:block">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <Card>
              <CardContent className="pt-6">
                {/* Step 1: Personal Info */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>First Name *</Label>
                        <Input
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          placeholder="John"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Last Name *</Label>
                        <Input
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Email Address *</Label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Phone Number *</Label>
                        <Input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 99512 61166"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Date of Birth *</Label>
                        <Input
                          type="date"
                          value={formData.dob}
                          onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Nationality *</Label>
                      <Select
                        value={formData.nationality}
                        onValueChange={(value) => setFormData({ ...formData, nationality: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select nationality" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="indian">Indian</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {/* Step 2: Visa Details */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label>Visa Type *</Label>
                      <Select
                        value={formData.visaType}
                        onValueChange={(value) => setFormData({ ...formData, visaType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select visa type" />
                        </SelectTrigger>
                        <SelectContent>
                          {visaTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Destination Country *</Label>
                      <Select
                        value={formData.destinationCountry}
                        onValueChange={(value) => setFormData({ ...formData, destinationCountry: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          {countries.map((country) => (
                            <SelectItem key={country} value={country}>
                              {country}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Intended Travel Date</Label>
                      <Input
                        type="date"
                        value={formData.travelDate}
                        onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Purpose of Travel *</Label>
                      <Textarea
                        value={formData.purpose}
                        onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                        placeholder="Briefly describe the purpose of your visa application..."
                        rows={4}
                      />
                    </div>
                  </div>
                )}

                {/* Step 3: Additional Info */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label>Previous Visa History</Label>
                      <RadioGroup
                        value={formData.previousVisa}
                        onValueChange={(value) => setFormData({ ...formData, previousVisa: value })}
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="visa-yes" />
                          <Label htmlFor="visa-yes">Yes, I have previous international travel</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="visa-no" />
                          <Label htmlFor="visa-no">No, this is my first international travel</Label>
                        </div>
                      </RadioGroup>
                    </div>
                    <div className="space-y-2">
                      <Label>Highest Education</Label>
                      <Select
                        value={formData.education}
                        onValueChange={(value) => setFormData({ ...formData, education: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select education level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high-school">High School</SelectItem>
                          <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
                          <SelectItem value="masters">Master's Degree</SelectItem>
                          <SelectItem value="phd">PhD</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Current Employment Status</Label>
                      <Select
                        value={formData.employment}
                        onValueChange={(value) => setFormData({ ...formData, employment: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select employment status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="employed">Employed</SelectItem>
                          <SelectItem value="self-employed">Self-Employed</SelectItem>
                          <SelectItem value="student">Student</SelectItem>
                          <SelectItem value="unemployed">Unemployed</SelectItem>
                          <SelectItem value="retired">Retired</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Additional Notes</Label>
                      <Textarea
                        value={formData.additionalNotes}
                        onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                        placeholder="Any additional information you'd like to share..."
                        rows={4}
                      />
                    </div>
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                      <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Drag & drop documents or <Button variant="link" className="p-0 h-auto">browse</Button>
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG up to 10MB</p>
                    </div>
                  </div>
                )}

                {/* Step 4: Review & Submit */}
                {step === 4 && (
                  <div className="space-y-6">
                    <div className="bg-secondary/50 rounded-lg p-6">
                      <h3 className="font-bold mb-4">Application Summary</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Name</p>
                          <p className="font-medium">{formData.firstName} {formData.lastName}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Email</p>
                          <p className="font-medium">{formData.email}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Phone</p>
                          <p className="font-medium">{formData.phone}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Visa Type</p>
                          <p className="font-medium">{visaTypes.find(v => v.value === formData.visaType)?.label || '-'}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Destination</p>
                          <p className="font-medium">{formData.destinationCountry || '-'}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Travel Date</p>
                          <p className="font-medium">{formData.travelDate || '-'}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="terms"
                          checked={formData.agreeTerms}
                          onCheckedChange={(checked) => setFormData({ ...formData, agreeTerms: checked as boolean })}
                        />
                        <Label htmlFor="terms" className="text-sm leading-tight cursor-pointer">
                          I agree to the <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link> and 
                          understand that visa approval is subject to embassy decision.
                        </Label>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="privacy"
                          checked={formData.agreePrivacy}
                          onCheckedChange={(checked) => setFormData({ ...formData, agreePrivacy: checked as boolean })}
                        />
                        <Label htmlFor="privacy" className="text-sm leading-tight cursor-pointer">
                          I consent to my data being processed as per the <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
                        </Label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation */}
                <div className="flex justify-between mt-8 pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={handlePrev}
                    disabled={step === 1}
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>
                  {step < totalSteps ? (
                    <Button onClick={handleNext}>
                      Next
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  ) : (
                    <Button onClick={handleSubmit} className="bg-gradient-accent" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Submit Application
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Apply;
