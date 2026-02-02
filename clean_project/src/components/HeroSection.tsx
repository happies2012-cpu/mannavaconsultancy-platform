import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import LazyImage from "./LazyImage";
import FloatingAppIcons from "./FloatingAppIcons";

// Custom 3D Motion Assets
import heroEducation from "@/assets/hero-education.png";
import heroEmployment from "@/assets/hero-employment.png";
import heroAI from "@/assets/hero-ai.png";
import heroBusiness from "@/assets/hero-business.png";
import heroImmigration from "@/assets/hero-immigration.png";
import heroDocuments from "@/assets/hero-documents.png";

const slides = [
  {
    title: "Overseas Education",
    subtitle: "Unlock Global Opportunities",
    description: "Expert guidance for admissions and visas to top-tier universities worldwide. Start your international academic journey with Mannava Consultancy.",
    image: heroEducation,
    badge: "🎓 EDUCATION EXPERTS"
  },
  {
    title: "Global Employment",
    subtitle: "Career Growth Without Borders",
    description: "Connecting world-class talent with international opportunities. Your dream career abroad starts with our expert job placement support.",
    image: heroEmployment,
    badge: "💼 CAREER LEADERS"
  },
  {
    title: "Software & AI Training",
    subtitle: "Master the Future of Tech",
    description: "Industry-leading certifications in AI, Data Science, and Software Development. Empower your skills with our professional training programs.",
    image: heroAI,
    badge: "🤖 AI & TECH INNOVATION"
  },
  {
    title: "Business Consulting",
    subtitle: "Strategic Industry Solutions",
    description: "Ranked among the top 10 business consultants. We provide expert strategic planning and growth operations across all industries.",
    image: heroBusiness,
    badge: "📊 TOP 10 CONSULTANTS"
  },
  {
    title: "Global Immigration",
    subtitle: "Your Path to PR & Citizenship",
    description: "Navigating complex immigration laws with 98% success rate. Personalized pathways to permanent residency in over 50 countries.",
    image: heroImmigration,
    badge: "🏠 IMMIGRATION EXPERTS"
  },
  {
    title: "Document Services",
    subtitle: "Secure & Verified Processing",
    description: "Official embassy attestation and document authentication. Trusted processing for all your international legal documentation needs.",
    image: heroDocuments,
    badge: "📋 VERIFIED SERVICES"
  }
];

const HeroSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);

    // Manual Autoplay
    const intervalId = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);

    return () => {
      clearInterval(intervalId);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden bg-black">
      {/* Embla Carousel Viewport */}
      <div className="h-full w-full" ref={emblaRef}>
        <div className="flex h-full w-full">
          {slides.map((slide, index) => (
            <div key={index} className="relative min-w-full flex-[0_0_100%] h-full">
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <LazyImage
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
                <div className="absolute inset-0 bg-visa-blue/20 mix-blend-multiply" />
              </div>

              {/* Content Overlay */}
              <div className="relative z-10 flex h-full items-center justify-center pt-20">
                <div className="container mx-auto px-4 text-center text-white">
                  <AnimatePresence mode="wait">
                    {selectedIndex === index && (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -30, scale: 1.05 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="mx-auto max-w-4xl space-y-8"
                      >
                        <motion.div
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                        >
                          <Badge variant="outline" className="border-visa-orange/50 bg-visa-orange/10 px-4 py-2 text-visa-orange backdrop-blur-md">
                            {slide.badge}
                          </Badge>
                        </motion.div>

                        <motion.h1
                          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter"
                          initial={{ opacity: 0, letterSpacing: "-0.05em" }}
                          animate={{ opacity: 1, letterSpacing: "0px" }}
                          transition={{ delay: 0.3, duration: 1 }}
                        >
                          {slide.title}
                        </motion.h1>

                        <motion.p
                          className="text-2xl md:text-3xl font-semibold text-blue-200"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.5, duration: 0.8 }}
                        >
                          {slide.subtitle}
                        </motion.p>

                        <motion.p
                          className="mx-auto max-w-2xl text-lg text-gray-300 leading-relaxed"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.6, duration: 0.8 }}
                        >
                          {slide.description}
                        </motion.p>

                        <motion.div
                          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.8, duration: 0.8 }}
                        >
                          <Button
                            className="bg-visa-orange hover:bg-visa-orange/90 text-white px-10 py-7 text-lg font-bold rounded-xl shadow-2xl shadow-visa-orange/20 transition-all hover:scale-105"
                            onClick={() => window.location.href = "/contact"}
                          >
                            Get Started Now
                          </Button>
                          <Button
                            variant="outline"
                            className="bg-white/5 border-white/20 hover:bg-white/10 text-white px-10 py-7 text-lg font-bold rounded-xl backdrop-blur-md transition-all hover:scale-105"
                            onClick={() => window.location.href = "/about"}
                          >
                            Learn More
                          </Button>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Controls */}
      <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-3 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`h-2 transition-all duration-500 rounded-full ${selectedIndex === index ? "w-12 bg-visa-orange" : "w-3 bg-white/30 hover:bg-white/50"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="absolute inset-0 flex items-center justify-between px-4 z-20 pointer-events-none">
        <button
          onClick={() => emblaApi && emblaApi.scrollPrev()}
          className="pointer-events-auto group h-14 w-14 flex items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-md transition-all hover:bg-visa-orange hover:scale-110"
        >
          <svg className="h-6 w-6 transform rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <button
          onClick={() => emblaApi && emblaApi.scrollNext()}
          className="pointer-events-auto group h-14 w-14 flex items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-md transition-all hover:bg-visa-orange hover:scale-110"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Floating 3D Elements */}
      <FloatingAppIcons />
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <motion.div
          className="absolute -top-20 -left-20 w-96 h-96 bg-visa-blue/20 rounded-full blur-[100px]"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-visa-orange/10 rounded-full blur-[120px]"
          animate={{
            x: [0, -40, 0],
            y: [0, -60, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />
      </div>
    </section>
  );
};

export default HeroSection;