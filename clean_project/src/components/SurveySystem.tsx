import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ClipboardList } from "lucide-react";

const SurveySystem = () => {
    const [step, setStep] = useState(1);
    const [completed, setCompleted] = useState(false);

    const handleNext = () => {
        if (step < 3) setStep(step + 1);
        else setCompleted(true);
    };

    if (completed) {
        return (
            <Card className="max-w-md mx-auto text-center p-12 glass-card">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex justify-center mb-6">
                    <CheckCircle2 className="w-16 h-16 text-green-500" />
                </motion.div>
                <h2 className="text-2xl font-bold mb-2">Thank You!</h2>
                <p className="text-muted-foreground">Your feedback helps us improve our consultancy services.</p>
                <Button className="mt-8" onClick={() => { setStep(1); setCompleted(false); }}>Restart Survey</Button>
            </Card>
        );
    }

    return (
        <Card className="max-w-2xl mx-auto shadow-elegant">
            <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                    <ClipboardList className="w-5 h-5 text-primary" />
                    <Badge variant="outline">Step {step} of 3</Badge>
                </div>
                <CardTitle className="text-2xl">Client Satisfaction Survey</CardTitle>
                <CardDescription>We value your feedback to provide better immigration services.</CardDescription>
            </CardHeader>
            <CardContent>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        {step === 1 && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">How would you rate your experience with our consultants?</h3>
                                <RadioGroup defaultValue="5">
                                    {["Very Poor", "Poor", "Average", "Good", "Excellent"].map((rating, i) => (
                                        <div key={i} className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-secondary/50 transition-colors">
                                            <RadioGroupItem value={String(i + 1)} id={`r${i}`} />
                                            <Label htmlFor={`r${i}`} className="flex-1 cursor-pointer">{rating}</Label>
                                        </div>
                                    ))}
                                </RadioGroup>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">What visa type did you apply for?</h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {["Study Abroad", "Work Visa", "Business", "Tourism"].map((type) => (
                                        <Button key={type} variant="outline" className="h-20 flex-col gap-2">
                                            <span className="font-bold">{type}</span>
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">Any additional comments or suggestions?</h3>
                                <Textarea placeholder="Tell us how we can do better..." className="min-h-[150px]" />
                            </div>
                        )}

                        <div className="flex justify-between pt-6 border-t">
                            <Button variant="ghost" onClick={() => step > 1 && setStep(step - 1)} disabled={step === 1}>Back</Button>
                            <Button onClick={handleNext} className="px-8 bg-gradient-accent">
                                {step === 3 ? "Submit Survey" : "Continue"}
                            </Button>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </CardContent>
        </Card>
    );
};

export default SurveySystem;
