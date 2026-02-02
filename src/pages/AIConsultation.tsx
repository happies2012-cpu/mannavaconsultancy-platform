import Layout from "@/components/Layout";
import AIAssistant from "@/components/AIAssistant";
import { motion } from "framer-motion";
import { Sparkles, Shield, Zap } from "lucide-react";

const AIConsultation = () => {
    return (
        <Layout>
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6"
                    >
                        <Sparkles className="w-4 h-4" />
                        Next-Gen Immigration Support
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
                    >
                        AI Consultation <span className="gradient-text">Engine</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-muted-foreground"
                    >
                        Get instant answers to your visa and immigration queries using our custom-trained
                        LLM models. Secure, fast, and available 24/7.
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <AIAssistant />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
                    {[
                        {
                            icon: <Zap className="w-6 h-6 text-yellow-500" />,
                            title: "Instant Response",
                            description: "No more waiting for days to get basic information."
                        },
                        {
                            icon: <Shield className="w-6 h-6 text-green-500" />,
                            title: "Privacy First",
                            description: "Your conversations are encrypted and secure."
                        },
                        {
                            icon: <Sparkles className="w-6 h-6 text-blue-500" />,
                            title: "Always Learning",
                            description: "Trained on the latest immigration laws and policies."
                        }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + (i * 0.1) }}
                            className="p-6 rounded-2xl bg-secondary/50 border border-border/50 text-center"
                        >
                            <div className="flex justify-center mb-4">{feature.icon}</div>
                            <h3 className="font-semibold mb-2">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default AIConsultation;
