import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Calculator, CheckCircle, XCircle, AlertCircle } from "lucide-react";

interface EligibilityResult {
    score: number;
    maxScore: number;
    percentage: number;
    status: 'high' | 'medium' | 'low';
    message: string;
    recommendations: string[];
}

const VisaEligibilityCalculator = () => {
    const [country, setCountry] = useState("");
    const [visaType, setVisaType] = useState("");
    const [age, setAge] = useState("");
    const [education, setEducation] = useState("");
    const [experience, setExperience] = useState("");
    const [languageScore, setLanguageScore] = useState("");
    const [funds, setFunds] = useState("");
    const [result, setResult] = useState<EligibilityResult | null>(null);

    const countries = [
        { value: "canada", label: "Canada" },
        { value: "australia", label: "Australia" },
        { value: "uk", label: "United Kingdom" },
        { value: "usa", label: "United States" },
        { value: "germany", label: "Germany" },
        { value: "newzealand", label: "New Zealand" },
    ];

    const visaTypes = [
        { value: "skilled", label: "Skilled Worker" },
        { value: "student", label: "Student Visa" },
        { value: "business", label: "Business/Investor" },
        { value: "family", label: "Family Sponsorship" },
    ];

    const educationLevels = [
        { value: "phd", label: "PhD/Doctorate", points: 25 },
        { value: "masters", label: "Master's Degree", points: 23 },
        { value: "bachelors", label: "Bachelor's Degree", points: 21 },
        { value: "diploma", label: "Diploma/Certificate", points: 15 },
        { value: "highschool", label: "High School", points: 5 },
    ];

    const calculateEligibility = () => {
        let score = 0;
        let maxScore = 100;
        const recommendations: string[] = [];

        // Age points (max 30)
        const ageNum = parseInt(age);
        if (ageNum >= 18 && ageNum <= 35) {
            score += 30;
        } else if (ageNum >= 36 && ageNum <= 45) {
            score += 25;
        } else if (ageNum >= 46 && ageNum <= 50) {
            score += 15;
        } else {
            score += 5;
            recommendations.push("Age is a factor. Consider applying sooner rather than later.");
        }

        // Education points (max 25)
        const eduPoints = educationLevels.find(e => e.value === education)?.points || 0;
        score += eduPoints;
        if (eduPoints < 21) {
            recommendations.push("Higher education qualifications can significantly improve your chances.");
        }

        // Work experience points (max 20)
        const expYears = parseInt(experience);
        if (expYears >= 6) {
            score += 20;
        } else if (expYears >= 4) {
            score += 15;
        } else if (expYears >= 2) {
            score += 10;
        } else if (expYears >= 1) {
            score += 5;
        } else {
            recommendations.push("Gaining more work experience can boost your eligibility score.");
        }

        // Language proficiency points (max 20)
        const langScore = parseInt(languageScore);
        if (langScore >= 8) {
            score += 20;
        } else if (langScore >= 7) {
            score += 16;
        } else if (langScore >= 6) {
            score += 12;
        } else if (langScore >= 5) {
            score += 8;
        } else {
            score += 4;
            recommendations.push("Improving your language test scores can significantly increase your points.");
        }

        // Financial capacity points (max 5)
        const fundsAmount = parseInt(funds);
        if (fundsAmount >= 50000) {
            score += 5;
        } else if (fundsAmount >= 30000) {
            score += 4;
        } else if (fundsAmount >= 20000) {
            score += 3;
        } else if (fundsAmount >= 10000) {
            score += 2;
        } else {
            score += 1;
            recommendations.push("Ensure you have sufficient funds to support your visa application.");
        }

        const percentage = (score / maxScore) * 100;
        let status: 'high' | 'medium' | 'low';
        let message: string;

        if (percentage >= 70) {
            status = 'high';
            message = "Excellent! You have a strong chance of visa approval. We recommend proceeding with your application.";
        } else if (percentage >= 50) {
            status = 'medium';
            message = "Good potential! With some improvements, you can strengthen your application significantly.";
        } else {
            status = 'low';
            message = "Your current profile needs improvement. Consider our recommendations to enhance your eligibility.";
        }

        if (recommendations.length === 0) {
            recommendations.push("Your profile looks strong! Consider booking a consultation to proceed with your application.");
        }

        setResult({
            score,
            maxScore,
            percentage,
            status,
            message,
            recommendations,
        });
    };

    const resetCalculator = () => {
        setCountry("");
        setVisaType("");
        setAge("");
        setEducation("");
        setExperience("");
        setLanguageScore("");
        setFunds("");
        setResult(null);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'high':
                return 'bg-green-500';
            case 'medium':
                return 'bg-yellow-500';
            case 'low':
                return 'bg-red-500';
            default:
                return 'bg-gray-500';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'high':
                return <CheckCircle className="h-12 w-12 text-green-500" />;
            case 'medium':
                return <AlertCircle className="h-12 w-12 text-yellow-500" />;
            case 'low':
                return <XCircle className="h-12 w-12 text-red-500" />;
            default:
                return null;
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-6 w-6" />
                    Visa Eligibility Calculator
                </CardTitle>
                <CardDescription>
                    Calculate your visa eligibility score based on various factors. This is an estimate and not a guarantee.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {!result ? (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="country">Destination Country *</Label>
                                <Select value={country} onValueChange={setCountry}>
                                    <SelectTrigger id="country">
                                        <SelectValue placeholder="Select country" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {countries.map((c) => (
                                            <SelectItem key={c.value} value={c.value}>
                                                {c.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="visaType">Visa Type *</Label>
                                <Select value={visaType} onValueChange={setVisaType}>
                                    <SelectTrigger id="visaType">
                                        <SelectValue placeholder="Select visa type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {visaTypes.map((v) => (
                                            <SelectItem key={v.value} value={v.value}>
                                                {v.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="age">Your Age *</Label>
                                <Input
                                    id="age"
                                    type="number"
                                    placeholder="Enter your age"
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                    min="18"
                                    max="65"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="education">Highest Education *</Label>
                                <Select value={education} onValueChange={setEducation}>
                                    <SelectTrigger id="education">
                                        <SelectValue placeholder="Select education level" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {educationLevels.map((e) => (
                                            <SelectItem key={e.value} value={e.value}>
                                                {e.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="experience">Work Experience (Years) *</Label>
                                <Input
                                    id="experience"
                                    type="number"
                                    placeholder="Years of experience"
                                    value={experience}
                                    onChange={(e) => setExperience(e.target.value)}
                                    min="0"
                                    max="30"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="languageScore">Language Test Score (IELTS/TOEFL) *</Label>
                                <Input
                                    id="languageScore"
                                    type="number"
                                    placeholder="e.g., 7.5 for IELTS"
                                    value={languageScore}
                                    onChange={(e) => setLanguageScore(e.target.value)}
                                    min="0"
                                    max="9"
                                    step="0.5"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="funds">Available Funds (USD) *</Label>
                                <Input
                                    id="funds"
                                    type="number"
                                    placeholder="Enter amount in USD"
                                    value={funds}
                                    onChange={(e) => setFunds(e.target.value)}
                                    min="0"
                                />
                            </div>
                        </div>

                        <Button
                            onClick={calculateEligibility}
                            className="w-full bg-gradient-accent"
                            disabled={!country || !visaType || !age || !education || !experience || !languageScore || !funds}
                        >
                            Calculate Eligibility
                        </Button>
                    </>
                ) : (
                    <div className="space-y-6">
                        <div className="text-center space-y-4">
                            {getStatusIcon(result.status)}
                            <div>
                                <h3 className="text-2xl font-bold mb-2">
                                    Your Eligibility Score: {result.score}/{result.maxScore}
                                </h3>
                                <Badge className={`${getStatusColor(result.status)} text-white`}>
                                    {result.percentage.toFixed(0)}% Match
                                </Badge>
                            </div>
                            <Progress value={result.percentage} className="h-3" />
                            <p className="text-muted-foreground">{result.message}</p>
                        </div>

                        <div className="space-y-3">
                            <h4 className="font-semibold">Recommendations:</h4>
                            <ul className="space-y-2">
                                {result.recommendations.map((rec, index) => (
                                    <li key={index} className="flex items-start gap-2 text-sm">
                                        <span className="text-primary mt-1">•</span>
                                        <span>{rec}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex gap-3">
                            <Button onClick={resetCalculator} variant="outline" className="flex-1">
                                Calculate Again
                            </Button>
                            <Button asChild className="flex-1 bg-gradient-accent">
                                <a href="/contact">Book Consultation</a>
                            </Button>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

export default VisaEligibilityCalculator;
