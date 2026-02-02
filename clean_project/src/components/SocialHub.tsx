import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, Twitter, Facebook, Linkedin, Share2, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const SocialHub = () => {
    const socialPlatforms = [
        { name: "Instagram", icon: <Instagram />, color: "bg-pink-600", followers: "12.5K" },
        { name: "Twitter", icon: <Twitter />, color: "bg-blue-400", followers: "8.2K" },
        { name: "Facebook", icon: <Facebook />, color: "bg-blue-700", followers: "15.1K" },
        { name: "LinkedIn", icon: <Linkedin />, color: "bg-blue-600", followers: "20.3K" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold">Social Media <span className="gradient-text">Hub</span></h2>
                    <p className="text-muted-foreground">Manage your brand's social presence and engagement</p>
                </div>
                <Button className="gap-2 bg-gradient-accent">
                    <Share2 className="w-4 h-4" /> Connect New Platform
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {socialPlatforms.map((platform, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -5 }}
                        className="group cursor-pointer"
                    >
                        <Card className="overflow-hidden border-none shadow-card hover:shadow-elegant transition-all">
                            <div className={`${platform.color} h-2`} />
                            <CardContent className="p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <div className={`p-3 rounded-xl ${platform.color} text-white`}>
                                        {platform.icon}
                                    </div>
                                    <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <h3 className="font-bold text-lg">{platform.name}</h3>
                                <p className="text-2xl font-black mt-1">{platform.followers}</p>
                                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Total Followers</p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Recent Mentions</CardTitle>
                    <CardDescription>What people are saying about Mannava Consultancy</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex gap-4 p-4 rounded-xl bg-background/50 border border-border/50">
                                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center font-bold">
                                    {["JD", "AS", "MK"][i]}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between">
                                        <h4 className="font-semibold">{["John Doe", "Alice Smith", "Michael Knight"][i]}</h4>
                                        <span className="text-xs text-muted-foreground">2h ago</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        "Just got my study visa for Canada! Thanks @MannavaConsultancy for the amazing support. Highly recommended! 🚀 #VisaSuccess"
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default SocialHub;
