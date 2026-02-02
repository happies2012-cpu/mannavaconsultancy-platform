import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, X, Send, Minimize2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Message {
    id: string;
    content: string;
    sender_id: string;
    sender_name: string;
    created_at: string;
    is_support: boolean;
}

const LiveChat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { user, profile } = useAuth();
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [unreadCount, setUnreadCount] = useState(0);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Subscribe to real-time messages
    useEffect(() => {
        if (!user || !isOpen) return;

        const channel = supabase
            .channel('chat-messages')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'chat_messages',
                    filter: `user_id=eq.${user.id}`,
                },
                (payload) => {
                    const newMsg = payload.new as any;
                    setMessages((prev) => [
                        ...prev,
                        {
                            id: newMsg.id,
                            content: newMsg.message,
                            sender_id: newMsg.sender_id || 'support',
                            sender_name: newMsg.sender_name || 'Support Team',
                            created_at: newMsg.created_at,
                            is_support: newMsg.is_support || false,
                        },
                    ]);

                    if (!isOpen || isMinimized) {
                        setUnreadCount((prev) => prev + 1);
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [user, isOpen, isMinimized]);

    // Load chat history
    useEffect(() => {
        if (!user || !isOpen) return;

        const loadMessages = async () => {
            setIsLoading(true);
            try {
                const { data, error } = await supabase
                    .from('chat_messages')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: true })
                    .limit(50);

                if (error) throw error;

                if (data) {
                    setMessages(
                        data.map((msg) => ({
                            id: msg.id,
                            content: msg.message,
                            sender_id: msg.sender_id || user.id,
                            sender_name: msg.sender_name || profile?.full_name || 'You',
                            created_at: msg.created_at,
                            is_support: msg.is_support || false,
                        }))
                    );
                }
            } catch (error) {
                console.error('Error loading messages:', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadMessages();
    }, [user, isOpen, profile]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !user) return;

        const messageContent = newMessage.trim();
        setNewMessage("");

        try {
            const { error } = await supabase.from('chat_messages').insert({
                user_id: user.id,
                message: messageContent,
                sender_id: user.id,
                sender_name: profile?.full_name || user.email?.split('@')[0] || 'User',
                is_support: false,
            });

            if (error) throw error;

            // Auto-response for demo (remove in production with real support)
            setTimeout(async () => {
                await supabase.from('chat_messages').insert({
                    user_id: user.id,
                    message: "Thank you for your message! Our support team will respond shortly.",
                    sender_id: 'support',
                    sender_name: 'Support Team',
                    is_support: true,
                });
            }, 2000);
        } catch (error) {
            console.error('Error sending message:', error);
            toast.error("Failed to send message");
        }
    };

    const handleOpen = () => {
        setIsOpen(true);
        setIsMinimized(false);
        setUnreadCount(0);
    };

    const handleMinimize = () => {
        setIsMinimized(!isMinimized);
    };

    const handleClose = () => {
        setIsOpen(false);
        setIsMinimized(false);
    };

    if (!isOpen) {
        return (
            <Button
                onClick={handleOpen}
                className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-gradient-accent hover:scale-110 transition-transform z-50"
                size="icon"
            >
                <MessageCircle className="h-6 w-6" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {unreadCount}
                    </span>
                )}
            </Button>
        );
    }

    return (
        <Card className="fixed bottom-6 right-6 w-96 h-[500px] shadow-2xl z-50 flex flex-col animate-fade-in">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 bg-gradient-accent text-white rounded-t-lg">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Live Support Chat
                </CardTitle>
                <div className="flex gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-white hover:bg-white/20"
                        onClick={handleMinimize}
                    >
                        <Minimize2 className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-white hover:bg-white/20"
                        onClick={handleClose}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            </CardHeader>

            {!isMinimized && (
                <>
                    <CardContent className="flex-1 p-4 overflow-hidden">
                        <ScrollArea className="h-full pr-4">
                            {isLoading ? (
                                <div className="flex items-center justify-center h-full">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                                </div>
                            ) : messages.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                                    <MessageCircle className="h-12 w-12 mb-4 opacity-50" />
                                    <p className="text-sm">No messages yet.</p>
                                    <p className="text-xs mt-2">Start a conversation with our support team!</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {messages.map((message) => (
                                        <div
                                            key={message.id}
                                            className={`flex ${message.is_support ? "justify-start" : "justify-end"
                                                }`}
                                        >
                                            <div
                                                className={`max-w-[80%] rounded-lg p-3 ${message.is_support
                                                        ? "bg-secondary text-foreground"
                                                        : "bg-primary text-primary-foreground"
                                                    }`}
                                            >
                                                <p className="text-xs font-semibold mb-1">
                                                    {message.sender_name}
                                                </p>
                                                <p className="text-sm">{message.content}</p>
                                                <p className="text-xs opacity-70 mt-1">
                                                    {new Date(message.created_at).toLocaleTimeString([], {
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                    <div ref={messagesEndRef} />
                                </div>
                            )}
                        </ScrollArea>
                    </CardContent>

                    <div className="p-4 border-t">
                        <form onSubmit={handleSendMessage} className="flex gap-2">
                            <Input
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder={user ? "Type your message..." : "Please login to chat"}
                                disabled={!user}
                                className="flex-1"
                            />
                            <Button type="submit" size="icon" disabled={!user || !newMessage.trim()}>
                                <Send className="h-4 w-4" />
                            </Button>
                        </form>
                        {!user && (
                            <p className="text-xs text-muted-foreground mt-2 text-center">
                                Please <a href="/login" className="text-primary hover:underline">login</a> to use live chat
                            </p>
                        )}
                    </div>
                </>
            )}
        </Card>
    );
};

export default LiveChat;
