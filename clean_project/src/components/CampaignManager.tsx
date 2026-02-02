import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Megaphone, Target, BarChart2 } from "lucide-react";

const initialCampaigns = [
    { id: 1, name: "Summer Study Special", status: "Active", reach: 1200, conversions: 45, budget: "$500" },
    { id: 2, name: "Work Visa Webinar", status: "Scheduled", reach: 0, conversions: 0, budget: "$200" },
    { id: 3, name: "Premium Membership Launch", status: "Completed", reach: 5000, conversions: 120, budget: "$1000" },
];

const CampaignManager = () => {
    const [campaigns, setCampaigns] = useState(initialCampaigns);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="text-lg font-semibold">Marketing Campaigns</h3>
                    <p className="text-sm text-muted-foreground">Monitor and manage your outreach efforts</p>
                </div>
                <Button className="gap-2">
                    <Plus className="w-4 h-4" /> New Campaign
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {campaigns.map((c) => (
                    <Card key={c.id} className="hover:shadow-md transition-shadow">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                    <Megaphone className="w-5 h-5 text-primary" />
                                </div>
                                <Badge variant={c.status === "Active" ? "default" : "secondary"}>{c.status}</Badge>
                            </div>
                            <CardTitle className="text-md mt-4">{c.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground flex items-center gap-1"><Target className="w-3 h-3" /> Reach</span>
                                    <span className="font-medium">{c.reach.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground flex items-center gap-1"><BarChart2 className="w-3 h-3" /> Conversions</span>
                                    <span className="font-medium">{c.conversions}</span>
                                </div>
                                <div className="flex justify-between text-sm border-t pt-2">
                                    <span className="text-muted-foreground">Budget</span>
                                    <span className="font-bold text-primary">{c.budget}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Newsletter Settings</CardTitle>
                    <CardDescription>Configure your email marketing integration</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-4">
                        <Input placeholder="Resend API Key" value="re_XXXXXXXXXXXXXX" readOnly type="password" />
                        <Button variant="outline">Update Key</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default CampaignManager;
