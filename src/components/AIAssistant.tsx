import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, User, Sparkles, Settings as SettingsIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ChatMessage {
    role: "user" | "assistant";
    content: string;
}

const AIAssistant = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { role: "assistant", content: "Hello! I am your Mannava AI Assistant. How can I help you with your visa or immigration questions today?" }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [model, setModel] = useState("Llama 3 (Local)");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg = input.trim();
        setInput("");
        setMessages(prev => [...prev, { role: "user", content: userMsg }]);
        setIsLoading(true);

        // Simulate AI response
        // In a real production app, this would hit /api/ai or a local Ollama instance
        setTimeout(() => {
            let response = "";
            if (userMsg.toLowerCase().includes("visa")) {
                response = "We offer various visa services including Study, Work, Business, and Tourism. Which one are you interested in?";
            } else if (userMsg.toLowerCase().includes("cost") || userMsg.toLowerCase().includes("price")) {
                response = "Our pricing varies based on the country and visa type. You can check our Pricing page for standard rates, or I can give you an estimate if you tell me your destination.";
            } else {
                response = "That's an interesting question. As an AI assistant specializing in immigration, I recommend checking our documentation or speaking with one of our human consultants for the most accurate advice.";
            }

            setMessages(prev => [...prev, { role: "assistant", content: response }]);
            setIsLoading(false);
        }, 1500);
    };

    return (
        <Card className="w-full max-w-4xl mx-auto h-[600px] flex flex-col glass-card shadow-elegant">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                        <Bot className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="text-xl">Mannava AI Assistant</CardTitle>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-accent" /> Powered by {model}
                        </p>
                    </div>
                </div>
                <Button variant="ghost" size="icon">
                    <SettingsIcon className="w-5 h-5" />
                </Button>
            </CardHeader>

            <CardContent className="flex-1 overflow-hidden p-6">
                <ScrollArea className="h-full pr-4">
                    <div className="space-y-4">
                        <AnimatePresence initial={false}>
                            {messages.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    <div className={`flex gap-3 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                                        <div className={`p-2 rounded-full h-fit ${msg.role === "user" ? "bg-accent/10" : "bg-primary/10"}`}>
                                            {msg.role === "user" ? <User className="w-4 h-4 text-accent" /> : <Bot className="w-4 h-4 text-primary" />}
                                        </div>
                                        <div className={`p-4 rounded-2xl ${msg.role === "user"
                                                ? "bg-accent text-accent-foreground rounded-tr-none"
                                                : "bg-secondary text-secondary-foreground rounded-tl-none"
                                            }`}>
                                            <p className="text-sm leading-relaxed">{msg.content}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {isLoading && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                                <div className="flex gap-3 max-w-[80%]">
                                    <div className="p-2 rounded-full bg-primary/10 h-fit">
                                        <Bot className="w-4 h-4 text-primary" />
                                    </div>
                                    <div className="bg-secondary p-4 rounded-2xl rounded-tl-none">
                                        <div className="flex gap-1">
                                            <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" />
                                            <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                                            <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                        <div ref={scrollRef} />
                    </div>
                </ScrollArea>
            </CardContent>

            <div className="p-6 border-t bg-muted/50">
                <form
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="flex gap-3"
                >
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask anything about visas or immigration..."
                        className="flex-1 bg-background border-primary/20 focus-visible:ring-primary"
                        disabled={isLoading}
                    />
                    <Button type="submit" disabled={isLoading || !input.trim()} className="px-6">
                        <Send className="w-4 h-4 mr-2" /> Send
                    </Button>
                </form>
                <p className="text-[10px] text-muted-foreground mt-3 text-center">
                    Mannava AI can make mistakes. Consider checking important information.
                </p>
            </div>
        </Card>
    );
};

export default AIAssistant;
