import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import ProtectedRoute from "@/components/ProtectedRoute";

// Pages
import Index from "./pages/Index";
import StudyAbroad from "./pages/StudyAbroad";
import WorkBusiness from "./pages/WorkBusiness";
import Tourism from "./pages/Tourism";
import VisaExtension from "./pages/VisaExtension";
import Documents from "./pages/Documents";
import Immigration from "./pages/Immigration";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import Payment from "./pages/Payment";
import Apply from "./pages/Apply";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Team from "./pages/Team";
import Blog from "./pages/Blog";
import FAQ from "./pages/FAQ";
import Pricing from "./pages/Pricing";
import Testimonials from "./pages/Testimonials";
import Careers from "./pages/Careers";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Admin from "./pages/Admin";
import Settings from "./pages/Settings";
import Consultant from "./pages/Consultant";
import TrackApplication from "./pages/TrackApplication";
import AIConsultation from "./pages/AIConsultation";
import NotFound from "./pages/NotFound";
import { seedMarketplaceData } from "./lib/seedData";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import { Database } from "lucide-react";
import { toast } from "sonner";

const queryClient = new QueryClient();

const SeedButton = () => {
  const { user } = useAuth();
  const [showButton, setShowButton] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

  useEffect(() => {
    if (window.location.search.includes('seed=true')) {
      setShowButton(true);
    }
  }, []);

  const handleSeed = async () => {
    if (!user) {
      toast.error("Please login first to seed data");
      return;
    }

    setIsSeeding(true);
    toast.info("Seeding data...");
    const result = await seedMarketplaceData(user.id);
    setIsSeeding(false);

    if (result.success) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };

  if (!showButton) return null;

  return (
    <button
      onClick={handleSeed}
      disabled={isSeeding}
      className="fixed bottom-4 right-4 z-50 p-3 bg-primary text-white rounded-full shadow-lg hover:opacity-90 transition-all flex items-center justify-center"
      title="Seed Marketplace Data"
    >
      <Database className={`h-5 w-5 ${isSeeding ? 'animate-pulse' : ''}`} />
    </button>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <SeedButton />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/study-abroad" element={<StudyAbroad />} />
              <Route path="/work-business" element={<WorkBusiness />} />
              <Route path="/tourism" element={<Tourism />} />
              <Route path="/visa-extension" element={<VisaExtension />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/immigration" element={<Immigration />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/team" element={<Team />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<Blog />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/track" element={<TrackApplication />} />
              <Route path="/ai" element={<AIConsultation />} />

              {/* Protected Routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/payment" element={
                <ProtectedRoute>
                  <Payment />
                </ProtectedRoute>
              } />
              <Route path="/apply" element={
                <ProtectedRoute>
                  <Apply />
                </ProtectedRoute>
              } />
              <Route path="/settings" element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } />

              {/* Consultant Routes */}
              <Route path="/consultant" element={
                <ProtectedRoute requireConsultant>
                  <Consultant />
                </ProtectedRoute>
              } />

              {/* Admin Routes */}
              <Route path="/admin" element={
                <ProtectedRoute requireAdmin>
                  <Admin />
                </ProtectedRoute>
              } />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
